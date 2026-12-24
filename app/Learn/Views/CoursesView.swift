import SwiftUI

/// The whole catalog, semester by semester.
struct CoursesView: View {
    @EnvironmentObject private var model: AppModel
    @State private var query = ""

    private var semesters: [(semester: Int, courses: [Course])] {
        guard let catalog = model.catalog else { return [] }
        let q = query.trimmingCharacters(in: .whitespaces).lowercased()
        guard !q.isEmpty else { return catalog.bySemester }
        return catalog.bySemester.compactMap { group -> (semester: Int, courses: [Course])? in
            let hits = group.courses.filter {
                $0.name.lowercased().contains(q)
                    || $0.code.lowercased().contains(q)
                    || $0.id.lowercased().contains(q)
                    || $0.threadName.lowercased().contains(q)
            }
            return hits.isEmpty ? nil : (semester: group.semester, courses: hits)
        }
    }

    var body: some View {
        Group {
            if model.catalog == nil {
                ScrollView { CatalogPlaceholder().padding(18) }
            } else {
                List {
                    ForEach(semesters, id: \.semester) { group in
                        Section {
                            ForEach(group.courses) { course in
                                NavigationLink(value: Route.course(course.id)) {
                                    CourseRow(course: course, enrolled: model.isEnrolled(course.id))
                                }
                                .listRowBackground(Brand.paper)
                                .listRowSeparatorTint(Brand.hairline)
                            }
                        } header: {
                            Eyebrow(text: "Year \((group.semester + 1) / 2) · Semester \(group.semester)")
                                .padding(.vertical, 4)
                        }
                    }
                }
                .listStyle(.plain)
                .scrollContentBackground(.hidden)
                .overlay {
                    if semesters.isEmpty {
                        ContentUnavailableView.search(text: query)
                    }
                }
            }
        }
        .background(Brand.paper)
        .navigationTitle("Courses")
        .navigationBarTitleDisplayMode(.inline)
        .searchable(text: $query, prompt: "Search the catalog")
        .refreshable { await model.start() }
    }
}

struct CourseRow: View {
    let course: Course
    let enrolled: Bool

    private var status: String {
        let n = course.days.count
        if n == 0 { return "Syllabus" }
        return n == 1 ? "1 day open" : "\(n) days open"
    }

    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: 12) {
            VStack(alignment: .leading, spacing: 3) {
                Text(course.code)
                    .font(.mono(11))
                    .tracking(1)
                    .foregroundStyle(Brand.gold)
                Text(course.name)
                    .font(.display(21, relativeTo: .title3))
                    .foregroundStyle(Brand.ink)
                    .multilineTextAlignment(.leading)
                Text("\(course.threadName) · \(status)")
                    .font(.footnote)
                    .foregroundStyle(course.days.isEmpty ? Brand.muted : Brand.live)
            }
            Spacer(minLength: 0)
            if enrolled {
                Image(systemName: "checkmark")
                    .font(.footnote.weight(.bold))
                    .foregroundStyle(Brand.marine)
                    .accessibilityLabel("Added")
            }
        }
        .contentShape(Rectangle())
    }
}
