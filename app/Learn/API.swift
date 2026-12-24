import Foundation

// The account API (account/src/index.mjs), reached at /api on the site's own
// address. The app sends the session as a bearer token; the server accepts that
// alongside the browser's cookie.

enum Site {
    static let host = "learn.sandiegotech.org"
    static let base = URL(string: "https://learn.sandiegotech.org")!
    static let catalog = URL(string: "https://learn.sandiegotech.org/assets/catalog.json")!

    /// A site path such as "/courses/HUM-101/day-01.html" as a full address.
    static func url(_ path: String) -> URL {
        URL(string: path, relativeTo: base)?.absoluteURL ?? base
    }
}

struct APIError: LocalizedError, Equatable {
    let status: Int
    let message: String

    var errorDescription: String? { message }
    var isUnauthorized: Bool { status == 401 }
}

struct API {
    var token: String?

    private static let session: URLSession = {
        let config = URLSessionConfiguration.ephemeral
        // The bearer token is the only credential: keep cookies out of it.
        config.httpShouldSetCookies = false
        config.httpCookieAcceptPolicy = .never
        config.timeoutIntervalForRequest = 20
        config.waitsForConnectivity = false
        return URLSession(configuration: config)
    }()

    struct Empty: Decodable {}
    private struct Failure: Decodable { let error: String? }

    func send<T: Decodable>(
        _ method: String,
        _ path: String,
        body: [String: String]? = nil
    ) async throws -> T {
        var request = URLRequest(url: Site.url("/api" + path))
        request.httpMethod = method
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        if let token { request.setValue("Bearer " + token, forHTTPHeaderField: "Authorization") }
        if let body { request.httpBody = try JSONEncoder().encode(body) }

        let (data, response) = try await API.session.data(for: request)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard (200..<300).contains(status) else {
            let said = (try? JSONDecoder().decode(Failure.self, from: data))?.error
            throw APIError(status: status, message: said ?? "The server answered \(status).")
        }
        return try JSONDecoder().decode(T.self, from: data)
    }

    // ── Sign-in ──────────────────────────────────────────────────────────────

    func requestCode(email: String) async throws {
        let _: Empty = try await send("POST", "/auth/request", body: ["email": email])
    }

    struct Verified: Decodable {
        let token: String
        let profile: Profile
    }

    func verify(email: String, code: String) async throws -> Verified {
        try await send("POST", "/auth/verify", body: ["email": email, "code": code])
    }

    // ── The signed-in learner ────────────────────────────────────────────────

    private struct Me: Decodable { let profile: Profile }
    private struct Lessons: Decodable { let lessons: [LessonStamp]? }
    private struct Enrollments: Decodable { let courses: [String]? }

    func me() async throws -> Profile {
        let me: Me = try await send("GET", "/me")
        return me.profile
    }

    func progress() async throws -> [LessonStamp] {
        let r: Lessons = try await send("GET", "/progress")
        return r.lessons ?? []
    }

    func enrollments() async throws -> [String] {
        let r: Enrollments = try await send("GET", "/enrollments")
        return r.courses ?? []
    }

    func enroll(_ course: String) async throws {
        let _: Empty = try await send("POST", "/enroll", body: ["course": course])
    }

    func unenroll(_ course: String) async throws {
        let _: Empty = try await send("POST", "/unenroll", body: ["course": course])
    }

    // ── The catalog ──────────────────────────────────────────────────────────

    /// The catalog's bytes, revalidated with the server so a Monday release
    /// shows up without anyone clearing a cache.
    static func catalogData() async throws -> Data {
        var request = URLRequest(url: Site.catalog)
        request.cachePolicy = .reloadRevalidatingCacheData
        let (data, response) = try await session.data(for: request)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard (200..<300).contains(status) else {
            throw APIError(status: status, message: "The catalog did not load (\(status)).")
        }
        return data
    }
}
