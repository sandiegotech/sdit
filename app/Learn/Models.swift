import Foundation

// The Swift mirror of what the site serves. `Catalog` is /assets/catalog.json
// (built by scripts/build_catalog.py); the rest are the account API's shapes
// (account/src/index.mjs). Decoding is lenient on purpose: a field the site adds
// or drops must not blank the app.

struct Catalog {
    var courses: [Course]

    func course(_ id: String) -> Course? { courses.first { $0.id == id } }

    /// Semesters in order, each with its courses in the catalog's thread order.
    var bySemester: [(semester: Int, courses: [Course])] {
        Dictionary(grouping: courses, by: \.semester)
            .sorted { $0.key < $1.key }
            .map { ($0.key, $0.value.sorted(by: Course.catalogOrder)) }
    }

    /// Courses with at least one released day.
    var open: [Course] { courses.filter { !$0.days.isEmpty }.sorted(by: Course.catalogOrder) }
}

extension Catalog: Decodable {
    private enum Keys: String, CodingKey { case courses }

    init(from decoder: Decoder) throws {
        let box = try decoder.container(keyedBy: Keys.self)
        let raw = try box.decode([String: Course.Body].self, forKey: .courses)
        courses = raw.map { Course(id: $0.key, body: $0.value) }.sorted(by: Course.catalogOrder)
    }
}

struct Course: Identifiable, Hashable {
    /// The directory name and the id the API uses, e.g. "HUM-101".
    let id: String
    /// The printed code, e.g. "HUM 101".
    let code: String
    let name: String
    let units: Int
    let thread: String
    let semester: Int
    let plannedDays: Int
    /// Released days only: the release gate has already been applied.
    let days: [Day]
    /// The whole planned arc, released or not.
    let planned: [PlannedDay]

    struct Day: Hashable, Decodable {
        let n: Int
        let path: String
        let title: String
    }

    struct PlannedDay: Hashable, Decodable {
        let n: Int
        let title: String
        let question: String?
        let publishes: String?
    }

    struct Body: Decodable {
        var code: String?
        var name: String?
        var units: Int?
        var thread: String?
        var semester: Int?
        var plannedDays: Int?
        var days: [Day]?
        var planned: [PlannedDay]?
    }

    init(id: String, body: Body) {
        self.id = id
        code = body.code ?? id.replacingOccurrences(of: "-", with: " ")
        name = body.name ?? id
        units = body.units ?? 0
        thread = body.thread ?? ""
        semester = body.semester ?? 0
        plannedDays = max(body.plannedDays ?? 15, 1)
        days = (body.days ?? []).sorted { $0.n < $1.n }
        planned = (body.planned ?? []).sorted { $0.n < $1.n }
    }

    var year: Int { (max(semester, 1) + 1) / 2 }

    var threadName: String { Course.threadNames[thread] ?? thread.capitalized }

    /// The first released day with no saved work, if any.
    func nextDay(done: Set<Int>) -> Day? { days.first { !done.contains($0.n) } }

    func released(_ n: Int) -> Day? { days.first { $0.n == n } }

    /// Thread names and their order, from knowledge/catalog.yaml.
    static let threadOrder = [
        "canon", "math-science", "computation", "rhetoric",
        "signal", "workshop", "field-capstone", "depth",
    ]
    static let threadNames = [
        "canon": "The Canon",
        "math-science": "Mathematics & Science",
        "computation": "Computation & Intelligent Systems",
        "rhetoric": "Rhetoric & Epistemics",
        "signal": "Culture & Signal",
        "workshop": "The Workshop",
        "field-capstone": "Field Term & Capstone",
        "depth": "The Depths",
    ]

    static func catalogOrder(_ a: Course, _ b: Course) -> Bool {
        if a.semester != b.semester { return a.semester < b.semester }
        let ta = threadOrder.firstIndex(of: a.thread) ?? threadOrder.count
        let tb = threadOrder.firstIndex(of: b.thread) ?? threadOrder.count
        if ta != tb { return ta < tb }
        return a.id < b.id
    }
}

struct Profile: Codable, Equatable {
    let email: String
    let role: String
    var tester: Bool?

    var roleLabel: String {
        switch role {
        case "subscriber": return "Subscriber"
        case "visitor": return "Visitor"
        case "student": return "Student"
        case "fellow": return "Fellow"
        case "professor": return "Professor"
        default: return "Member"
        }
    }
}

/// One row of GET /progress: a lesson the learner has saved work in.
struct LessonStamp: Decodable, Equatable {
    let lesson: String
    let updatedAt: String?
}

/// Which days are done in which course. A day counts as done once it holds
/// saved work, the same rule the site's course strip uses.
struct WorkProgress: Equatable {
    private(set) var done: [String: Set<Int>] = [:]
    private(set) var latest: [String: String] = [:]

    init(lessons: [LessonStamp] = []) {
        for row in lessons {
            guard let (course, day) = WorkProgress.parse(row.lesson) else { continue }
            done[course, default: []].insert(day)
            let stamp = row.updatedAt ?? ""
            if stamp >= (latest[course] ?? "") { latest[course] = stamp }
        }
    }

    func days(in course: String) -> Set<Int> { done[course] ?? [] }

    /// Courses with saved work, most recently touched first.
    var recentCourses: [String] {
        latest.sorted { $0.value == $1.value ? $0.key < $1.key : $0.value > $1.value }.map(\.key)
    }

    private static let lessonPattern = try! NSRegularExpression(
        pattern: #"/courses/([A-Z]+-\d+)/day-(\d{2})(?:\.html)?$"#
    )

    /// "/courses/HUM-101/day-01" → ("HUM-101", 1)
    static func parse(_ lesson: String) -> (course: String, day: Int)? {
        let range = NSRange(lesson.startIndex..., in: lesson)
        guard let match = lessonPattern.firstMatch(in: lesson, range: range),
              let courseRange = Range(match.range(at: 1), in: lesson),
              let dayRange = Range(match.range(at: 2), in: lesson),
              let day = Int(lesson[dayRange])
        else { return nil }
        return (String(lesson[courseRange]), day)
    }
}

enum PublishDate {
    private static let parser: DateFormatter = {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.timeZone = TimeZone(identifier: "America/Los_Angeles")
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()

    private static let printer: DateFormatter = {
        let f = DateFormatter()
        f.timeZone = TimeZone(identifier: "America/Los_Angeles")
        f.setLocalizedDateFormatFromTemplate("MMMd")
        return f
    }()

    /// "2027-01-11" → "Jan 11"
    static func label(_ iso: String?) -> String? {
        guard let iso, let date = parser.date(from: iso) else { return nil }
        return printer.string(from: date)
    }
}
