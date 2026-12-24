import SwiftUI

/// The SDIT Card: who is signed in, and the way out.
struct AccountView: View {
    @EnvironmentObject private var model: AppModel
    @State private var confirmSignOut = false

    private var version: String {
        let info = Bundle.main.infoDictionary
        let short = info?["CFBundleShortVersionString"] as? String ?? "1.0"
        let build = info?["CFBundleVersion"] as? String ?? "1"
        return "\(short) (\(build))"
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 28) {
                if let profile = model.profile, model.isSignedIn {
                    card(profile)
                } else {
                    signedOut
                }
                about
            }
            .padding(.horizontal, 18)
            .padding(.vertical, 24)
        }
        .background(Brand.paper)
        .navigationTitle("Your SDIT Card")
        .navigationBarTitleDisplayMode(.inline)
        .confirmationDialog("Sign out of this device?", isPresented: $confirmSignOut, titleVisibility: .visible) {
            Button("Sign out", role: .destructive) { Task { await model.signOut() } }
        } message: {
            Text("Your answers stay in your account.")
        }
    }

    private func card(_ profile: Profile) -> some View {
        VStack(alignment: .leading, spacing: 16) {
            InkBand {
                HStack(alignment: .top) {
                    VStack(alignment: .leading, spacing: 10) {
                        Eyebrow(text: profile.roleLabel, color: Brand.goldOnInk)
                        Text(profile.email)
                            .font(.display(24, relativeTo: .title2))
                            .foregroundStyle(.white)
                            .textSelection(.enabled)
                        Text("San Diego Institute of Technology")
                            .font(.footnote)
                            .foregroundStyle(.white.opacity(0.75))
                    }
                    Spacer()
                    Image("Shield")
                        .resizable()
                        .scaledToFit()
                        .frame(height: 44)
                        .accessibilityHidden(true)
                }
            }
            Text("Your answers and your Portfolio are kept in this account, and follow you to learn.sandiegotech.org on any device.")
                .font(.subheadline)
                .foregroundStyle(Brand.inkSoft)
            Button("Sign out") { confirmSignOut = true }
                .buttonStyle(SecondaryButtonStyle())
        }
    }

    private var signedOut: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Sign in to keep your answers and your Portfolio on every device.")
                .font(.display(24, relativeTo: .title2))
                .foregroundStyle(Brand.ink)
                .fixedSize(horizontal: false, vertical: true)
            Text("No password. We email you a six-digit code. Everything is open without an account; signing in is what saves your work.")
                .font(.subheadline)
                .foregroundStyle(Brand.inkSoft)
            Button("Sign in") { model.showSignIn = true }
                .buttonStyle(PrimaryButtonStyle())
        }
    }

    private var about: some View {
        VStack(alignment: .leading, spacing: 10) {
            Eyebrow(text: "The Institute")
            VStack(spacing: 0) {
                Rectangle().fill(Brand.hairline).frame(height: 1)
                LinkRow(title: "Accreditation", detail: "Where authorization stands, stated plainly",
                        route: .web(path: "/accreditation.html", title: "Accreditation"))
                ExternalRow(title: "sandiegotech.org", detail: "The Institute, The Daily, and everything else",
                            url: URL(string: "https://www.sandiegotech.org")!)
                ExternalRow(title: "The open curriculum on GitHub", detail: "Every lesson, and this app's source",
                            url: URL(string: "https://github.com/sandiegotech/sdit")!)
            }
            Text("SDIT Learn \(version)")
                .font(.mono(11))
                .foregroundStyle(Brand.muted)
                .padding(.top, 8)
        }
    }
}

struct ExternalRow: View {
    let title: String
    let detail: String
    let url: URL

    var body: some View {
        Link(destination: url) {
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
                Image(systemName: "arrow.up.forward")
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
