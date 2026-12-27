import SwiftUI

/// One course: add it, read its overview, and open its days.
struct CourseDetailView: View {
    let courseID: String
    @EnvironmentObject private var model: AppModel

    var body: some View {
        ScrollView {
            if let course = model.catalog?.course(courseID) {
                content(course)
            } else {
                CatalogPlaceholder().padding(18)
            }
        }
        .background(Brand.paper)
        .navigationTitle(model.catalog?.course(courseID)?.code ?? "Course")
        .navigationBarTitleDisplayMode(.inline)
    }

    @ViewBuilder
    private func content(_ course: Course) -> some View {
        let done = model.progress.days(in: course.id)
        let enrolled = model.isEnrolled(course.id)

        VStack(alignment: .leading, spacing: 24) {
            VStack(alignment: .leading, spacing: 10) {
                Eyebrow(text: course.threadName)
                Text(course.name)
                    .font(.display(34, relativeTo: .largeTitle))
                    .foregroundStyle(Brand.ink)
                    .fixedSize(horizontal: false, vertical: true)
                Text(facts(course))
                    .font(.subheadline)
                    .foregroundStyle(Brand.muted)
            }

            if model.isSignedIn, !done.isEmpty || enrolled {
                VStack(alignment: .leading, spacing: 6) {
                    ProgressRule(fraction: Double(done.count) / Double(course.plannedDays))
                    Text("\(done.count) of \(course.plannedDays) days")
                        .font(.footnote)
                        .foregroundStyle(Brand.muted)
                }
            }

            VStack(alignment: .leading, spacing: 10) {
                if let next = course.nextDay(done: done) {
                    NavigationLink(value: Route.lesson(next)) {
                        Text(done.isEmpty ? "Begin Day \(next.n) →" : "Continue to Day \(next.n) →")
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(PrimaryButtonStyle())
                }
                Button {
                    Task { await model.toggleEnrollment(course.id) }
                } label: {
                    Text(enrolled ? "✓ Added to My Courses" : "+ Add to My Courses")
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(SecondaryButtonStyle())
                .accessibilityHint(enrolled ? "Removes this course from My Courses" : "")
            }

            VStack(spacing: 0) {
                Rectangle().fill(Brand.hairline).frame(height: 1)
                LinkRow(
                    title: "Course overview",
                    detail: "The syllabus, the texts, and the made thing",
                    route: .web(path: "/courses/\(course.id)/", title: course.code)
                )
            }

            days(course, done: done)
        }
        .padding(.horizontal, 18)
        .padding(.vertical, 24)
    }

    /// "HUM 101 · 2 units · Year 1, Semester 1". Units are left out when the
    /// catalog does not carry them.
    private func facts(_ course: Course) -> String {
        var parts = [course.code]
        if course.units > 0 { parts.append("\(course.units) \(course.units == 1 ? "unit" : "units")") }
        parts.append("Year \(course.year), Semester \(course.semester)")
        return parts.joined(separator: " · ")
    }

    @ViewBuilder
    private func days(_ course: Course, done: Set<Int>) -> some View {
        // The planned arc when the catalog carries one; otherwise what is out.
        let rows: [DayRow.Model] = course.planned.isEmpty
            ? course.days.map { DayRow.Model(n: $0.n, title: $0.title, question: nil, publishes: nil, released: $0) }
            : course.planned.map {
                DayRow.Model(n: $0.n, title: $0.title, question: $0.question,
                             publishes: $0.publishes, released: course.released($0.n))
            }

        if !rows.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                Eyebrow(text: "The days")
                VStack(spacing: 0) {
                    Rectangle().fill(Brand.hairline).frame(height: 1)
                    ForEach(rows, id: \.n) { row in
                        DayRow(row: row, done: done.contains(row.n))
                        Rectangle().fill(Brand.hairline).frame(height: 1)
                    }
                }
            }
        }
    }
}

/// One day of a course. Released days open; the rest say when they publish.
struct DayRow: View {
    struct Model {
        let n: Int
        let title: String
        let question: String?
        let publishes: String?
        let released: Course.Day?
    }

    let row: Model
    let done: Bool

    var body: some View {
        if let day = row.released {
            NavigationLink(value: Route.lesson(day)) { label(open: true) }
                .buttonStyle(.plain)
        } else {
            label(open: false)
        }
    }

    private var trailing: String {
        if row.released != nil { return "" }
        if let date = PublishDate.label(row.publishes) { return date }
        return "Soon"
    }

    private func label(open: Bool) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 14) {
            Text(String(format: "%02d", row.n))
                .font(.mono(13))
                .foregroundStyle(open ? Brand.gold : Brand.muted.opacity(0.7))
                .frame(width: 26, alignment: .leading)
            VStack(alignment: .leading, spacing: 3) {
                Text(row.title)
                    .font(.display(20, relativeTo: .title3))
                    .foregroundStyle(open ? Brand.ink : Brand.muted)
                    .multilineTextAlignment(.leading)
                if open, let question = row.question, !question.isEmpty {
                    Text(question)
                        .font(.displayItalic(16, relativeTo: .subheadline))
                        .foregroundStyle(Brand.inkSoft)
                        .multilineTextAlignment(.leading)
                }
            }
            Spacer(minLength: 8)
            if open {
                Image(systemName: done ? "checkmark" : "chevron.forward")
                    .font(.footnote.weight(.semibold))
                    .foregroundStyle(done ? Brand.live : Brand.muted)
                    .accessibilityLabel(done ? "Answered" : "")
            } else {
                Text(trailing)
                    .font(.mono(11))
                    .foregroundStyle(Brand.muted)
            }
        }
        .padding(.vertical, 12)
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }
}
