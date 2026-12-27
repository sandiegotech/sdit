import Foundation
import SwiftUI

enum AppTab: Hashable { case today, courses, portfolio, card }

enum Route: Hashable {
    case course(String)
    case web(path: String, title: String)

    static func lesson(_ day: Course.Day) -> Route {
        .web(path: day.path + ".html", title: "Day \(day.n)")
    }
}

/// Everything the screens share: the catalog, the session, and what the
/// signed-in learner has added and done. The server holds all of it; this only
/// keeps a copy for the screen.
@MainActor
final class AppModel: ObservableObject {
    @Published var catalog: Catalog?
    @Published var catalogFailed = false
    @Published private(set) var profile: Profile?
    @Published private(set) var enrolled: [String] = []
    @Published private(set) var progress = WorkProgress()
    @Published var showSignIn = false
    @Published var tab: AppTab = .today
    /// Bumped on sign-in and sign-out so open web pages are rebuilt with the
    /// new session.
    @Published private(set) var webEpoch = 0

    private(set) var token: String?
    private let defaults = UserDefaults.standard
    private let profileKey = "profile.v1"

    var isSignedIn: Bool { profile != nil && token != nil }
    private var api: API { API(token: token) }

    init() {
        token = Keychain.token
        if token != nil, let data = defaults.data(forKey: profileKey) {
            profile = try? JSONDecoder().decode(Profile.self, from: data)
        }
        if let data = try? Data(contentsOf: AppModel.catalogCache) {
            catalog = try? JSONDecoder().decode(Catalog.self, from: data)
        }
        #if DEBUG
        applyDebugHooks()
        #endif
    }

    func start() async {
        async let catalog: Void = loadCatalog()
        async let account: Void = refreshAccount()
        _ = await (catalog, account)
    }

    // ── Catalog ──────────────────────────────────────────────────────────────

    private static var catalogCache: URL {
        FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("catalog.json")
    }

    func loadCatalog() async {
        do {
            let data = try await API.catalogData()
            catalog = try JSONDecoder().decode(Catalog.self, from: data)
            catalogFailed = false
            try? data.write(to: AppModel.catalogCache, options: .atomic)
        } catch {
            // Keep showing the last copy if there is one.
            catalogFailed = catalog == nil
        }
    }

    // ── Session ──────────────────────────────────────────────────────────────

    func requestCode(email: String) async throws {
        try await API().requestCode(email: email)
    }

    func verify(email: String, code: String) async throws {
        let result = try await API().verify(email: email, code: code)
        token = result.token
        Keychain.token = result.token
        setProfile(result.profile)
        await WebSession.signIn(token: result.token)
        webEpoch += 1
        await refreshAccount()
    }

    func signOut() async {
        token = nil
        Keychain.token = nil
        setProfile(nil)
        enrolled = []
        progress = WorkProgress()
        // Answers a signed-out browser keeps on the device would otherwise be
        // picked up by whoever signs in next.
        await WebSession.signOut()
        webEpoch += 1
    }

    private func setProfile(_ value: Profile?) {
        profile = value
        if let value, let data = try? JSONEncoder().encode(value) {
            defaults.set(data, forKey: profileKey)
        } else {
            defaults.removeObject(forKey: profileKey)
        }
    }

    /// Re-read the profile, progress and courses. Only a definite 401 signs the
    /// learner out; a network blip or a cold start must not.
    func refreshAccount() async {
        guard token != nil else { return }
        #if DEBUG
        if debugStub { return }
        #endif
        do {
            setProfile(try await api.me())
        } catch let error as APIError where error.isUnauthorized {
            await signOut()
            return
        } catch {}
        async let lessons = try? await api.progress()
        async let courses = try? await api.enrollments()
        let (l, c) = await (lessons, courses)
        if let l { progress = WorkProgress(lessons: l) }
        if let c { enrolled = c }
    }

    func refreshProgress() async {
        guard token != nil else { return }
        #if DEBUG
        if debugStub { return }
        #endif
        if let lessons = try? await api.progress() { progress = WorkProgress(lessons: lessons) }
    }

    // ── Courses ──────────────────────────────────────────────────────────────

    func isEnrolled(_ course: String) -> Bool { enrolled.contains(course) }

    /// Add or remove a course. The screen changes at once and is put back if
    /// the server refuses.
    func toggleEnrollment(_ course: String) async {
        guard isSignedIn else { showSignIn = true; return }
        let before = enrolled
        let adding = !before.contains(course)
        enrolled = adding ? before + [course] : before.filter { $0 != course }
        do {
            if adding { try await api.enroll(course) } else { try await api.unenroll(course) }
        } catch {
            enrolled = before
        }
    }

    /// The learner's courses: the ones they added, then any other they have
    /// written in, most recent first.
    var myCourses: [Course] {
        guard let catalog else { return [] }
        var ids = enrolled
        for id in progress.recentCourses where !ids.contains(id) { ids.append(id) }
        return ids.compactMap(catalog.course)
    }

    // ── Debug hooks (screenshots in CI; never in a release build) ────────────

    #if DEBUG
    private var debugStub = false
    private(set) var debugRoute: Route?
    private(set) var debugTitle: String?

    private func applyDebugHooks() {
        let env = ProcessInfo.processInfo.environment
        switch env["LEARN_DEBUG_TAB"] {
        case "courses": tab = .courses
        case "portfolio": tab = .portfolio
        case "card": tab = .card
        default: break
        }
        if let id = env["LEARN_DEBUG_COURSE"] { debugRoute = .course(id) }
        if let path = env["LEARN_DEBUG_OPEN"] { debugRoute = .web(path: path, title: "") }
        if env["LEARN_DEBUG_SIGNIN"] != nil { showSignIn = true }
        if env["LEARN_DEBUG_STUB"] != nil {
            // A made-up learner, so the signed-in screens can be seen without a code.
            debugStub = true
            token = "stub"
            profile = Profile(email: "learner@example.com", role: "visitor", tester: false)
            enrolled = ["HUM-101", "CS-110", "MATH-110"]
            progress = WorkProgress(lessons: [
                LessonStamp(lesson: "/courses/HUM-101/day-01", updatedAt: "2026-12-20T10:00:00Z"),
            ])
        }
    }
    #endif
}
