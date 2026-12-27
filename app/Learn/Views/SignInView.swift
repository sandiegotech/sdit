import SwiftUI

/// Passwordless sign-in: an email, then the six-digit code sent to it.
struct SignInView: View {
    @EnvironmentObject private var model: AppModel
    @Environment(\.dismiss) private var dismiss

    private enum Step { case email, code }
    private enum Field { case email, code }

    @State private var step = Step.email
    @State private var email = ""
    @State private var code = ""
    @State private var message = ""
    @State private var working = false
    @FocusState private var focus: Field?

    private var cleanEmail: String { email.trimmingCharacters(in: .whitespacesAndNewlines) }
    private var cleanCode: String { code.filter(\.isNumber) }

    private var canSubmit: Bool {
        if working { return false }
        switch step {
        case .email: return cleanEmail.contains("@") && cleanEmail.contains(".")
        case .code: return cleanCode.count == 6
        }
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 18) {
                    Text("Your SDIT Card")
                        .font(.display(34, relativeTo: .largeTitle))
                        .foregroundStyle(Brand.ink)
                    Text("Sign in to keep your answers and your Portfolio on every device.")
                        .font(.body)
                        .foregroundStyle(Brand.inkSoft)

                    switch step {
                    case .email:
                        field("Email") {
                            TextField("you@example.com", text: $email)
                                .textContentType(.emailAddress)
                                .keyboardType(.emailAddress)
                                .textInputAutocapitalization(.never)
                                .autocorrectionDisabled()
                                .submitLabel(.continue)
                                .focused($focus, equals: .email)
                                .onSubmit(submit)
                        }
                    case .code:
                        field("Enter the code we emailed to \(cleanEmail)") {
                            TextField("6-digit code", text: $code)
                                .textContentType(.oneTimeCode)
                                .keyboardType(.numberPad)
                                .font(.mono(22, relativeTo: .title3))
                                .focused($focus, equals: .code)
                                .onChange(of: code) { _, _ in
                                    if cleanCode.count == 6, !working { submit() }
                                }
                        }
                    }

                    if !message.isEmpty {
                        Text(message)
                            .font(.subheadline)
                            .foregroundStyle(Color(hex: 0x9E2B25))
                            .fixedSize(horizontal: false, vertical: true)
                    }

                    Button(action: submit) {
                        HStack(spacing: 10) {
                            if working { ProgressView().tint(.white) }
                            Text(step == .email ? "Email me a code" : "Sign in")
                        }
                        .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(PrimaryButtonStyle())
                    .disabled(!canSubmit)
                    .opacity(canSubmit ? 1 : 0.5)

                    if step == .code {
                        Button("Use a different email") {
                            step = .email
                            code = ""
                            message = ""
                            focus = .email
                        }
                        .font(.subheadline)
                        .foregroundStyle(Brand.marine)
                    }
                }
                .padding(22)
            }
            .background(Brand.paper)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") { dismiss() }
                }
            }
            .onAppear { focus = .email }
        }
        .tint(Brand.marine)
        .preferredColorScheme(.light)
    }

    private func field<Content: View>(_ label: String, @ViewBuilder content: () -> Content) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(label)
                .font(.subheadline.weight(.medium))
                .foregroundStyle(Brand.inkSoft)
            content()
                .padding(.horizontal, 14)
                .frame(minHeight: 50)
                .background(Brand.surface)
                .overlay(Rectangle().stroke(Brand.hairline, lineWidth: 1))
        }
    }

    private func submit() {
        guard canSubmit else { return }
        working = true
        message = ""
        Task {
            defer { working = false }
            do {
                switch step {
                case .email:
                    try await model.requestCode(email: cleanEmail)
                    step = .code
                    focus = .code
                case .code:
                    try await model.verify(email: cleanEmail, code: cleanCode)
                    dismiss()
                }
            } catch let error as APIError {
                message = error.message
                if step == .code { code = "" }
            } catch {
                message = "That did not go through. Check your connection and try again."
            }
        }
    }
}
