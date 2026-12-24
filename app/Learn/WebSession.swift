import Foundation
import WebKit

// How the app's sign-in reaches the site's own pages.
//
// Lessons, the Portfolio and the rest are the site itself, shown in a web view.
// The site knows a learner by an HttpOnly `sdit_session` cookie plus two flags in
// localStorage (assets/js/account.js). The app signs in natively, then hands the
// web view the same cookie and the same flags, so a lesson opened here saves to
// the same account as one opened in a browser. The token itself is never placed
// where page scripts can read it.

enum WebSession {
    static let cookieName = "sdit_session"

    @MainActor
    static func signIn(token: String) async {
        guard let cookie = cookie(token: token) else { return }
        await WKWebsiteDataStore.default().httpCookieStore.setCookie(cookie)
    }

    /// Forget everything the web view holds: the cookie, and any answers a
    /// signed-out visit left in localStorage.
    @MainActor
    static func signOut() async {
        let store = WKWebsiteDataStore.default()
        await store.removeData(
            ofTypes: WKWebsiteDataStore.allWebsiteDataTypes(),
            modifiedSince: .distantPast
        )
    }

    static func cookie(token: String) -> HTTPCookie? {
        HTTPCookie(properties: [
            .name: cookieName,
            .value: token,
            .domain: Site.host,
            .path: "/",
            .secure: "TRUE",
            .expires: expiry(of: token) ?? Date().addingTimeInterval(30 * 24 * 60 * 60),
            HTTPCookiePropertyKey("HttpOnly"): "TRUE",
            HTTPCookiePropertyKey("SameSite"): "Lax",
        ])
    }

    /// The `exp` claim of the session token, so the cookie lapses with it.
    static func expiry(of token: String) -> Date? {
        let parts = token.split(separator: ".")
        guard parts.count == 3 else { return nil }
        var body = String(parts[1]).replacingOccurrences(of: "-", with: "+")
            .replacingOccurrences(of: "_", with: "/")
        while body.count % 4 != 0 { body += "=" }
        guard let data = Data(base64Encoded: body),
              let claims = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let exp = claims["exp"] as? Double
        else { return nil }
        return Date(timeIntervalSince1970: exp)
    }

    /// Runs before any page script. It tells the site whether a learner is
    /// signed in, and hides the site's own header and footer, which the app's
    /// navigation replaces.
    static func bootstrapScript(profile: Profile?) -> String {
        var profileJSON = "null"
        if let profile,
           let data = try? JSONEncoder().encode(profile),
           let text = String(data: data, encoding: .utf8) {
            profileJSON = text
        }
        return """
        (function () {
          if (location.hostname !== "\(Site.host)") return;
          var profile = \(profileJSON);
          try {
            if (profile) {
              localStorage.setItem("sdit:profile", JSON.stringify(profile));
              localStorage.setItem("sdit:cookie-session", "1");
              localStorage.removeItem("sdit:session");
            } else {
              localStorage.removeItem("sdit:profile");
              localStorage.removeItem("sdit:cookie-session");
              localStorage.removeItem("sdit:session");
            }
          } catch (e) {}
          // Hide the site's chrome before the first paint. The root element is
          // normally there already; wait for it if it is not.
          function dress() {
            var root = document.documentElement;
            if (!root) return false;
            root.classList.add("sdit-app");
            var style = document.createElement("style");
            style.textContent = \(jsString(css));
            root.appendChild(style);
            return true;
          }
          if (!dress()) {
            var watch = new MutationObserver(function () { if (dress()) watch.disconnect(); });
            watch.observe(document, { childList: true });
          }

          function askNative() {
            try { window.webkit.messageHandlers.sdit.postMessage({ type: "signin" }); } catch (e) {}
          }
          // Sign-in belongs to the app: one session, kept in the Keychain.
          document.addEventListener("click", function (e) {
            var t = e.target && e.target.closest && e.target.closest("[data-sdit-signin], .account-signin");
            if (!t) return;
            e.preventDefault();
            e.stopPropagation();
            askNative();
          }, true);
          var tries = 0;
          var timer = setInterval(function () {
            if (window.SDITAccount) { window.SDITAccount.openSignIn = askNative; clearInterval(timer); }
            else if (++tries > 100) clearInterval(timer);
          }, 100);
        })();
        """
    }

    static let css = """
    html.sdit-app .masthead,
    html.sdit-app .skip-link,
    html.sdit-app .course-strip,
    html.sdit-app footer.colophon { display: none !important; }
    html.sdit-app { -webkit-text-size-adjust: 100%; -webkit-tap-highlight-color: rgba(0,0,0,0); }
    html.sdit-app body { -webkit-touch-callout: default; }
    """

    private static func jsString(_ text: String) -> String {
        guard let data = try? JSONSerialization.data(withJSONObject: [text]),
              let json = String(data: data, encoding: .utf8)
        else { return "\"\"" }
        return String(json.dropFirst().dropLast())
    }
}
