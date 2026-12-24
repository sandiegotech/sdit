import SwiftUI

/// The first screen. Signed in, it is the learner's courses and the next day
/// in each. Signed out, it is the way in.
struct TodayView: View {
    @EnvironmentObject private var model: AppModel

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 0) {
                Masthead()
                if model.isSignedIn { signedInBand } else { welcomeBand }

                VStack(alignment: .leading, spacing: 28) {
                    if model.catalog == nil {
                        CatalogPlaceholder()
                    } else {
                        if model.isSignedIn { myCourses }
                        openNow
                        curriculum
                    }
                }
                .padding(.horizontal, 18)
                .padding(.vertical, 26)
            }
        }
        .background(Brand.paper)
        .navigationTitle("Today")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar(.hidden, for: .navigationBar)
        .refreshable { await model.start() }
    }

    // ── Bands ────────────────────────────────────────────────────────────────

    private var welcomeBand: some View {
        InkBand {
            Eyebrow(text: "The Curriculum · Open Courseware", color: Brand.goldOnInk)
            (Text("Four years, one day ")
                + Text("at a time").font(.displayItalic(38, relativeTo: .largeTitle)).foregroundColor(Brand.goldOnInk)
                + Text("."))
                .font(.display(38, relativeTo: .largeTitle))
                .foregroundStyle(.white)
                .fixedSize(horizontal: false, vertical: true)
            Text("A whole four-year degree, written out as daily lessons. Each day takes about ten minutes to read and ends with one question.")
                .font(.display(20, relativeTo: .body))
                .foregroundStyle(.white.opacity(0.9))
                .fixedSize(horizontal: false, vertical: true)
            VStack(alignment: .leading, spacing: 10) {
                NavigationLink(value: Route.web(path: "/begin/", title: "Day 0")) {
                    Text("Begin at Day 0 →")
                }
                .buttonStyle(PrimaryButtonStyle(onInk: true))
                Button("Sign in") { model.showSignIn = true }
                    .buttonStyle(SecondaryButtonStyle(onInk: true))
            }
            .padding(.top, 6)
        }
    }

    private var signedInBand: some View {
        InkBand {
            Eyebrow(text: "Your coursework", color: Brand.goldOnInk)
            Text("My Courses")
                .font(.display(38, relativeTo: .largeTitle))
                .foregroundStyle(.white)
        }
    }

    // ── Sections ─────────────────────────────────────────────────────────────

    @ViewBuilder
    private var myCourses: some View {
        let courses = model.myCourses
        if courses.isEmpty {
            VStack(alignment: .leading, spacing: 12) {
                Text("Add your first course")
                    .font(.display(26, relativeTo: .title2))
                    .foregroundStyle(Brand.ink)
                Text("Browse the curriculum and add courses to build your own track. Your progress then shows up here.")
                    .font(.body)
                    .foregroundStyle(Brand.inkSoft)
                Button("Browse the courses") { model.tab = .courses }
                    .buttonStyle(PrimaryButtonStyle())
            }
        } else {
            VStack(spacing: 12) {
                ForEach(courses) { course in
                    MyCourseCard(course: course, done: model.progress.days(in: course.id))
                }
            }
        }
    }

    /// Courses with released days that are not already in My Courses.
    @ViewBuilder
    private var openNow: some View {
        let mine = Set(model.myCourses.map(\.id))
        let open = (model.catalog?.open ?? []).filter { !mine.contains($0.id) }
        if !open.isEmpty {
            VStack(alignment: .leading, spacing: 10) {
                Eyebrow(text: "Open now")
                VStack(spacing: 0) {
                    ForEach(open) { course in
                        NavigationLink(value: Route.course(course.id)) {
                            CourseRow(course: course, enrolled: false)
                                .padding(.vertical, 12)
                        }
                        .buttonStyle(.plain)
                        Rectangle().fill(Brand.hairline).frame(height: 1)
                    }
                }
            }
        }
    }

    private var curriculum: some View {
        VStack(alignment: .leading, spacing: 10) {
            Eyebrow(text: "The Curriculum")
            VStack(spacing: 0) {
                LinkRow(title: "Day 0", detail: "The Commitment, and your first answers", route: .web(path: "/begin/", title: "Day 0"))
                LinkRow(title: "The Path", detail: "Every day of the four years, in order", route: .web(path: "/curriculum/day-by-day.html", title: "The Path"))
                LinkRow(title: "The Schedule", detail: "What publishes, and when", route: .web(path: "/curriculum/schedule.html", title: "Schedule"))
                LinkRow(title: "The Degree", detail: "How the BA in Technology is built", route: .web(path: "/curriculum/index.html", title: "The Degree"))
            }
        }
    }
}

/// A course the learner is in: where they are, and one tap to the next day.
struct MyCourseCard: View {
    let course: Course
    let done: Set<Int>

    private var next: Course.Day? { course.nextDay(done: done) }

    private var route: Route {
        if let next { return .lesson(next) }
        return .course(course.id)
    }

    private var verb: String {
        if let next { return done.isEmpty ? "Begin Day \(next.n) →" : "Continue to Day \(next.n) →" }
        return course.days.isEmpty ? "Coming soon" : "Up to date · Course overview →"
    }

    var body: some View {
        NavigationLink(value: route) {
            Card {
                VStack(alignment: .leading, spacing: 8) {
                    Text(course.code)
                        .font(.mono(12))
                        .tracking(1)
                        .foregroundStyle(Brand.gold)
                    Text(course.name)
                        .font(.display(24, relativeTo: .title2))
                        .foregroundStyle(Brand.ink)
                        .multilineTextAlignment(.leading)
                    ProgressRule(fraction: Double(done.count) / Double(course.plannedDays))
                        .padding(.vertical, 4)
                    HStack {
                        Text("\(done.count) of \(course.plannedDays) days")
                            .foregroundStyle(Brand.muted)
                        Spacer()
                        Text(verb)
                            .fontWeight(.medium)
                            .foregroundStyle(Brand.marine)
                    }
                    .font(.subheadline)
                }
            }
        }
        .buttonStyle(.plain)
        .accessibilityElement(children: .combine)
    }
}

struct LinkRow: View {
    let title: String
    let detail: String
    let route: Route

    var body: some View {
        NavigationLink(value: route) {
            HStack(alignment: .firstTextBaseline) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(title)
                        .font(.display(21, relativeTo: .title3))
                        .foregroundStyle(Brand.ink)
                    Text(detail)
                        .font(.subheadline)
                        .foregroundStyle(Brand.muted)
                        .multilineTextAlignment(.leading)
                }
                Spacer()
                Image(systemName: "chevron.forward")
                    .font(.footnote.weight(.semibold))
                    .foregroundStyle(Brand.muted)
            }
            .padding(.vertical, 12)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        Rectangle().fill(Brand.hairline).frame(height: 1)
    }
}

/// Shown until the catalog arrives, or when it cannot.
struct CatalogPlaceholder: View {
    @EnvironmentObject private var model: AppModel

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            if model.catalogFailed {
                Text("The catalog did not load.")
                    .font(.display(24, relativeTo: .title2))
                    .foregroundStyle(Brand.ink)
                Text("Check your connection and try again.")
                    .foregroundStyle(Brand.muted)
                Button("Try again") { Task { await model.loadCatalog() } }
                    .buttonStyle(PrimaryButtonStyle())
            } else {
                ProgressView()
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 40)
            }
        }
    }
}

/// The site's masthead: the shield and the Institute's name.
struct Masthead: View {
    var body: some View {
        HStack(spacing: 10) {
            Image("Shield")
                .resizable()
                .scaledToFit()
                .frame(height: 26)
                .accessibilityHidden(true)
            Text("SAN DIEGO INSTITUTE OF TECHNOLOGY")
                .font(.mono(11))
                .tracking(1.3)
                .foregroundStyle(Brand.ink)
                .lineLimit(1)
                .minimumScaleFactor(0.7)
            Spacer(minLength: 0)
        }
        .padding(.horizontal, 18)
        .padding(.vertical, 12)
        .frame(maxWidth: .infinity)
        .background(Brand.paper)
        .overlay(alignment: .bottom) { Rectangle().fill(Brand.hairline).frame(height: 1) }
    }
}
