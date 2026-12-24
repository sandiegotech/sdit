import SwiftUI
import UIKit
import WebKit

/// One web view and what the screen needs to know about it.
@MainActor
final class WebState: NSObject, ObservableObject {
    @Published var title = ""
    @Published var progress = 0.0
    @Published var isLoading = false
    @Published var canGoBack = false
    @Published var failure: String?
    @Published var currentURL: URL?

    private(set) var webView: WKWebView?
    private var observers: [NSKeyValueObservation] = []
    private var home: URL?
    var onSignIn: (() -> Void)?

    /// Build the web view once, signed in as `profile` (or signed out).
    func open(_ url: URL, token: String?, profile: Profile?) {
        guard webView == nil else { return }
        home = url

        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        config.allowsInlineMediaPlayback = true
        config.userContentController.addUserScript(WKUserScript(
            source: WebSession.bootstrapScript(profile: profile),
            injectionTime: .atDocumentStart,
            forMainFrameOnly: true
        ))
        config.userContentController.add(MessageRelay(self), name: "sdit")

        let view = WKWebView(frame: .zero, configuration: config)
        view.navigationDelegate = self
        view.uiDelegate = self
        view.allowsBackForwardNavigationGestures = true
        view.isOpaque = false
        view.backgroundColor = UIColor(hex: 0xFCFBF8)
        view.scrollView.backgroundColor = UIColor(hex: 0xFCFBF8)
        view.scrollView.contentInsetAdjustmentBehavior = .automatic

        let refresh = UIRefreshControl()
        refresh.addTarget(self, action: #selector(pulled(_:)), for: .valueChanged)
        view.scrollView.refreshControl = refresh

        observers = [
            view.observe(\.estimatedProgress) { [weak self] v, _ in
                Task { @MainActor in self?.progress = v.estimatedProgress }
            },
            view.observe(\.isLoading) { [weak self] v, _ in
                Task { @MainActor in self?.isLoading = v.isLoading }
            },
            view.observe(\.canGoBack) { [weak self] v, _ in
                Task { @MainActor in self?.canGoBack = v.canGoBack }
            },
            view.observe(\.title) { [weak self] v, _ in
                Task { @MainActor in self?.title = WebState.clean(v.title ?? "") }
            },
            view.observe(\.url) { [weak self] v, _ in
                Task { @MainActor in self?.currentURL = v.url }
            },
        ]
        webView = view

        // The cookie has to be in the store before the first request leaves.
        Task {
            if let token, profile != nil { await WebSession.signIn(token: token) }
            view.load(URLRequest(url: url))
        }
    }

    func reload() {
        failure = nil
        guard let webView else { return }
        if webView.url == nil, let home { webView.load(URLRequest(url: home)) } else { webView.reload() }
    }

    func goBack() { webView?.goBack() }

    @objc private func pulled(_ control: UIRefreshControl) {
        reload()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { control.endRefreshing() }
    }

    /// "Day 01 — The Oldest Story | SDIT" → "Day 01 — The Oldest Story"
    static func clean(_ title: String) -> String {
        var text = title
        for tail in [" — San Diego Institute of Technology", " | San Diego Institute of Technology",
                     " — SDIT", " | SDIT", " · SDIT"] {
            if text.hasSuffix(tail) { text = String(text.dropLast(tail.count)) }
        }
        return text.trimmingCharacters(in: .whitespaces)
    }

    fileprivate func received(_ body: Any) {
        guard let message = body as? [String: Any], message["type"] as? String == "signin" else { return }
        onSignIn?()
    }

    private func presenter() -> UIViewController? {
        var top = webView?.window?.rootViewController
        while let next = top?.presentedViewController { top = next }
        return top
    }
}

/// The content controller holds its handler strongly; this keeps that from
/// pinning the web view in memory.
private final class MessageRelay: NSObject, WKScriptMessageHandler {
    weak var state: WebState?
    init(_ state: WebState) { self.state = state }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        let body = message.body
        Task { @MainActor [weak state] in state?.received(body) }
    }
}

extension WebState: WKNavigationDelegate {
    func webView(
        _ webView: WKWebView,
        decidePolicyFor action: WKNavigationAction,
        decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
    ) {
        guard let url = action.request.url else { return decisionHandler(.allow) }
        let scheme = (url.scheme ?? "").lowercased()

        // mailto:, tel: and the like belong to the system.
        if scheme != "http", scheme != "https", scheme != "about", scheme != "blob", scheme != "data" {
            UIApplication.shared.open(url)
            return decisionHandler(.cancel)
        }

        let mainFrame = action.targetFrame?.isMainFrame ?? true
        let onSite = url.host == Site.host || scheme == "about" || scheme == "blob" || scheme == "data"

        // Embedded frames (the lesson videos) load where they are.
        guard mainFrame else { return decisionHandler(.allow) }

        if !onSite {
            // Anything off the site opens in the browser, not inside the app.
            if action.navigationType == .linkActivated || action.targetFrame == nil {
                UIApplication.shared.open(url)
                return decisionHandler(.cancel)
            }
            return decisionHandler(.allow)
        }

        // A link that asks for a new window stays in this one.
        if action.targetFrame == nil {
            webView.load(action.request)
            return decisionHandler(.cancel)
        }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        failure = nil
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        report(error)
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        report(error)
    }

    private func report(_ error: Error) {
        let e = error as NSError
        // Cancelled loads and the ones this delegate turned away are not failures.
        if e.domain == NSURLErrorDomain, e.code == NSURLErrorCancelled { return }
        if e.domain == "WebKitErrorDomain", e.code == 102 { return }
        failure = e.localizedDescription
    }
}

extension WebState: WKUIDelegate {
    func webView(
        _ webView: WKWebView,
        createWebViewWith configuration: WKWebViewConfiguration,
        for action: WKNavigationAction,
        windowFeatures: WKWindowFeatures
    ) -> WKWebView? {
        if let url = action.request.url {
            if url.host == Site.host { webView.load(action.request) } else { UIApplication.shared.open(url) }
        }
        return nil
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptAlertPanelWithMessage message: String,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping () -> Void
    ) {
        guard let presenter = presenter() else { return completionHandler() }
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
        presenter.present(alert, animated: true)
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptConfirmPanelWithMessage message: String,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping (Bool) -> Void
    ) {
        guard let presenter = presenter() else { return completionHandler(false) }
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) })
        alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) })
        presenter.present(alert, animated: true)
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptTextInputPanelWithPrompt prompt: String,
        defaultText: String?,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping (String?) -> Void
    ) {
        guard let presenter = presenter() else { return completionHandler(nil) }
        let alert = UIAlertController(title: nil, message: prompt, preferredStyle: .alert)
        alert.addTextField { $0.text = defaultText }
        alert.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(nil) })
        alert.addAction(UIAlertAction(title: "OK", style: .default) { [weak alert] _ in
            completionHandler(alert?.textFields?.first?.text)
        })
        presenter.present(alert, animated: true)
    }
}

private struct WebViewHost: UIViewRepresentable {
    let webView: WKWebView

    func makeUIView(context: Context) -> WKWebView { webView }
    func updateUIView(_ view: WKWebView, context: Context) {}
}

/// A page of the site, inside the app's navigation.
struct WebScreen: View {
    let path: String
    var title = ""

    @EnvironmentObject private var model: AppModel
    @StateObject private var state = WebState()

    private var shareURL: URL { state.currentURL ?? Site.url(path) }

    var body: some View {
        ZStack(alignment: .top) {
            Brand.paper.ignoresSafeArea()
            if let webView = state.webView {
                WebViewHost(webView: webView)
                    .ignoresSafeArea(edges: .bottom)
                    .opacity(state.failure == nil ? 1 : 0)
            }
            if state.isLoading, state.failure == nil {
                ProgressView(value: state.progress)
                    .progressViewStyle(.linear)
                    .tint(Brand.gold)
            }
            if let failure = state.failure {
                VStack(spacing: 14) {
                    Eyebrow(text: "Offline")
                    Text("This page did not load.")
                        .font(.display(26))
                        .foregroundStyle(Brand.ink)
                    Text(failure)
                        .font(.subheadline)
                        .foregroundStyle(Brand.muted)
                        .multilineTextAlignment(.center)
                    Button("Try again") { state.reload() }
                        .buttonStyle(PrimaryButtonStyle())
                        .padding(.top, 6)
                }
                .padding(32)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
            }
        }
        .navigationTitle(state.title.isEmpty ? title : state.title)
        .navigationBarTitleDisplayMode(.inline)
        // One way back: through the web view's own history first, then out.
        .navigationBarBackButtonHidden(state.canGoBack)
        .toolbar {
            if state.canGoBack {
                ToolbarItem(placement: .topBarLeading) {
                    Button { state.goBack() } label: {
                        Label("Back", systemImage: "chevron.backward")
                    }
                }
            }
            ToolbarItem(placement: .topBarTrailing) {
                Menu {
                    Button { state.reload() } label: { Label("Reload", systemImage: "arrow.clockwise") }
                    ShareLink(item: shareURL) { Label("Share", systemImage: "square.and.arrow.up") }
                    Button { UIApplication.shared.open(shareURL) } label: {
                        Label("Open in Safari", systemImage: "safari")
                    }
                } label: {
                    Label("More", systemImage: "ellipsis.circle")
                }
            }
        }
        .onAppear {
            state.onSignIn = { model.showSignIn = true }
            state.open(Site.url(path), token: model.token, profile: model.profile)
        }
        .onDisappear {
            // Whatever was written on the page is on the server now.
            Task { await model.refreshProgress() }
        }
    }
}
