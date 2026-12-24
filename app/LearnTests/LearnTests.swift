import XCTest
@testable import Learn

final class CatalogTests: XCTestCase {
    private func siteCatalog() throws -> Catalog {
        let url = try XCTUnwrap(Bundle(for: CatalogTests.self).url(forResource: "catalog", withExtension: "json"))
        return try JSONDecoder().decode(Catalog.self, from: Data(contentsOf: url))
    }

    /// The catalog the site serves today decodes, whole.
    func testSiteCatalogDecodes() throws {
        let catalog = try siteCatalog()
        XCTAssertGreaterThan(catalog.courses.count, 40)

        let hum = try XCTUnwrap(catalog.course("HUM-101"))
        XCTAssertEqual(hum.code, "HUM 101")
        XCTAssertEqual(hum.name, "The Ancient World")
        XCTAssertEqual(hum.semester, 1)
        XCTAssertEqual(hum.year, 1)
        XCTAssertEqual(hum.threadName, "The Canon")
        XCTAssertEqual(hum.days.first?.path, "/courses/HUM-101/day-01")
        XCTAssertEqual(hum.planned.count, hum.plannedDays)
    }

    /// Every released day has a path the progress parser understands, so a
    /// saved answer can always be matched back to its day.
    func testEveryReleasedDayParses() throws {
        for course in try siteCatalog().courses {
            for day in course.days {
                let parsed = try XCTUnwrap(WorkProgress.parse(day.path), day.path)
                XCTAssertEqual(parsed.course, course.id)
                XCTAssertEqual(parsed.day, day.n)
            }
        }
    }

    func testSemestersAreInOrder() throws {
        let semesters = try siteCatalog().bySemester.map(\.semester)
        XCTAssertEqual(semesters, semesters.sorted())
        XCTAssertEqual(semesters.first, 1)
    }

    /// A field the site drops or adds must not blank the app.
    func testLenientDecoding() throws {
        let json = #"{"courses":{"NEW-999":{"name":"A New Course","extra":{"x":1}}}}"#
        let catalog = try JSONDecoder().decode(Catalog.self, from: Data(json.utf8))
        let course = try XCTUnwrap(catalog.course("NEW-999"))
        XCTAssertEqual(course.code, "NEW 999")
        XCTAssertEqual(course.plannedDays, 15)
        XCTAssertTrue(course.days.isEmpty)
    }

    func testNextDaySkipsDoneDays() {
        let body = Course.Body(days: [
            .init(n: 1, path: "/courses/X-100/day-01", title: "One"),
            .init(n: 2, path: "/courses/X-100/day-02", title: "Two"),
        ])
        let course = Course(id: "X-100", body: body)
        XCTAssertEqual(course.nextDay(done: [])?.n, 1)
        XCTAssertEqual(course.nextDay(done: [1])?.n, 2)
        XCTAssertNil(course.nextDay(done: [1, 2]))
    }
}

final class ProgressTests: XCTestCase {
    func testParse() {
        XCTAssertEqual(WorkProgress.parse("/courses/HUM-101/day-01")?.course, "HUM-101")
        XCTAssertEqual(WorkProgress.parse("/courses/HUM-101/day-01")?.day, 1)
        XCTAssertEqual(WorkProgress.parse("/courses/CS-110/day-12.html")?.day, 12)
        XCTAssertNil(WorkProgress.parse("/begin"))
        XCTAssertNil(WorkProgress.parse("/courses/HUM-101"))
        XCTAssertNil(WorkProgress.parse("/courses/HUM-101/day-1"))
    }

    func testDoneDaysAndRecency() {
        let progress = WorkProgress(lessons: [
            LessonStamp(lesson: "/courses/HUM-101/day-01", updatedAt: "2026-12-01T10:00:00Z"),
            LessonStamp(lesson: "/courses/HUM-101/day-02", updatedAt: "2026-12-03T10:00:00Z"),
            LessonStamp(lesson: "/courses/CS-110/day-01", updatedAt: "2026-12-20T10:00:00Z"),
            LessonStamp(lesson: "/begin", updatedAt: "2026-12-22T10:00:00Z"),
        ])
        XCTAssertEqual(progress.days(in: "HUM-101"), [1, 2])
        XCTAssertEqual(progress.days(in: "CS-110"), [1])
        XCTAssertEqual(progress.days(in: "MATH-110"), [])
        XCTAssertEqual(progress.recentCourses, ["CS-110", "HUM-101"])
    }

    func testPublishDate() {
        XCTAssertNotNil(PublishDate.label("2027-01-11"))
        XCTAssertNil(PublishDate.label(nil))
        XCTAssertNil(PublishDate.label("soon"))
    }
}

final class WebSessionTests: XCTestCase {
    /// header.payload.signature, with exp = 2000000000.
    private let token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhQGIuY28iLCJleHAiOjIwMDAwMDAwMDB9.c2ln"

    func testCookieMatchesTheSites() throws {
        let cookie = try XCTUnwrap(WebSession.cookie(token: token))
        XCTAssertEqual(cookie.name, "sdit_session")
        XCTAssertEqual(cookie.value, token)
        XCTAssertEqual(cookie.domain, "learn.sandiegotech.org")
        XCTAssertEqual(cookie.path, "/")
        XCTAssertTrue(cookie.isSecure)
        XCTAssertTrue(cookie.isHTTPOnly)
        // iOS caps a cookie's life at 400 days, so it may lapse before the token.
        let expires = try XCTUnwrap(cookie.expiresDate)
        XCTAssertGreaterThan(expires, Date())
        XCTAssertLessThanOrEqual(expires, Date(timeIntervalSince1970: 2_000_000_000))
    }

    func testExpiryReadsTheTokensClaim() {
        XCTAssertEqual(WebSession.expiry(of: token), Date(timeIntervalSince1970: 2_000_000_000))
    }

    func testExpiryOfAMalformedTokenIsNil() {
        XCTAssertNil(WebSession.expiry(of: "not-a-token"))
        XCTAssertNil(WebSession.expiry(of: "a.b.c"))
    }

    /// The token must never reach a place page scripts can read.
    func testBootstrapCarriesTheProfileButNeverTheToken() {
        let profile = Profile(email: "a@b.co", role: "visitor", tester: false)
        let script = WebSession.bootstrapScript(profile: profile)
        XCTAssertTrue(script.contains("a@b.co"))
        XCTAssertTrue(script.contains("sdit:cookie-session"))
        XCTAssertFalse(script.contains(token))

        let signedOut = WebSession.bootstrapScript(profile: nil)
        XCTAssertTrue(signedOut.contains("var profile = null;"))
    }

    @MainActor
    func testTitleCleaning() {
        XCTAssertEqual(WebState.clean("The Path — San Diego Institute of Technology"), "The Path")
        XCTAssertEqual(WebState.clean("Day 01 — The Oldest Story Is About You"), "Day 01 — The Oldest Story Is About You")
    }
}
