import SwiftUI

// SDIT Learn: the Curriculum (learn.sandiegotech.org) as an app.
//
// The server holds everything: the lessons, the catalog, and each learner's
// answers. The app signs in to the same account the site uses, shows the
// learner's courses and the catalog natively, and opens lessons and the
// Portfolio as the site's own pages, signed in. Nothing is stored here that
// the site does not also have.

@main
struct LearnApp: App {
    @StateObject private var model = AppModel()

    init() { Chrome.apply() }

    var body: some Scene {
        WindowGroup {
            RootView()
                .environmentObject(model)
                .preferredColorScheme(.light)
                .tint(Brand.marine)
                .task { await model.start() }
        }
    }
}

struct RootView: View {
    @EnvironmentObject private var model: AppModel
    @Environment(\.scenePhase) private var scenePhase
    @State private var todayPath: [Route] = []

    var body: some View {
        TabView(selection: $model.tab) {
            NavigationStack(path: $todayPath) {
                TodayView().routes()
            }
            .tabItem { Label("Today", systemImage: "sun.horizon") }
            .tag(AppTab.today)

            NavigationStack {
                CoursesView().routes()
            }
            .tabItem { Label("Courses", systemImage: "books.vertical") }
            .tag(AppTab.courses)

            NavigationStack {
                WebScreen(path: "/portfolio/", title: "Portfolio")
                    .id(model.webEpoch)
            }
            .tabItem { Label("Portfolio", systemImage: "book.closed") }
            .tag(AppTab.portfolio)

            NavigationStack {
                AccountView().routes()
            }
            .tabItem { Label("Card", systemImage: "person.text.rectangle") }
            .tag(AppTab.card)
        }
        .sheet(isPresented: $model.showSignIn) {
            SignInView()
        }
        .onChange(of: scenePhase) { _, phase in
            // Coming back to the app: pick up work done on another device.
            if phase == .active { Task { await model.start() } }
        }
        #if DEBUG
        .onAppear {
            if let route = model.debugRoute, todayPath.isEmpty { todayPath = [route] }
        }
        #endif
    }
}

extension View {
    /// Where a `Route` leads, for every navigation stack in the app.
    func routes() -> some View {
        navigationDestination(for: Route.self) { route in
            switch route {
            case .course(let id):
                CourseDetailView(courseID: id)
            case .web(let path, let title):
                WebScreen(path: path, title: title)
            }
        }
    }
}
