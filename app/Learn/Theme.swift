import SwiftUI
import UIKit

// The site's palette and type, so the app and learn.sandiegotech.org read as one
// place: paper, navy ink, marine links, gold labels. Flat and ruled: no shadows,
// no rounded corners.

enum Brand {
    static let paper = Color(hex: 0xFCFBF8)
    static let surface = Color.white
    static let surfaceSoft = Color(hex: 0xF4F1E8)
    static let ink = Color(hex: 0x101C2C)
    static let inkSoft = Color(hex: 0x2E3744)
    static let muted = Color(hex: 0x5A6472)
    static let marine = Color(hex: 0x234E70)
    static let hairline = Color(hex: 0xD9D4C8)
    static let gold = Color(hex: 0xA8842C)
    /// Gold as it appears on the navy bands, where the label gold is too dark.
    static let goldOnInk = Color(hex: 0xD2B15C)
    static let live = Color(hex: 0x166534)
}

extension Color {
    init(hex: UInt32) {
        self.init(
            .sRGB,
            red: Double((hex >> 16) & 0xFF) / 255,
            green: Double((hex >> 8) & 0xFF) / 255,
            blue: Double(hex & 0xFF) / 255,
            opacity: 1
        )
    }
}

extension UIColor {
    convenience init(hex: UInt32) {
        self.init(
            red: CGFloat((hex >> 16) & 0xFF) / 255,
            green: CGFloat((hex >> 8) & 0xFF) / 255,
            blue: CGFloat(hex & 0xFF) / 255,
            alpha: 1
        )
    }
}

extension Font {
    /// EB Garamond, the site's display face. Falls back to the system font if
    /// the bundled file is ever missing.
    static func display(_ size: CGFloat, relativeTo style: Font.TextStyle = .title) -> Font {
        .custom("EBGaramond-Regular", size: size, relativeTo: style)
    }
    static func displayMedium(_ size: CGFloat, relativeTo style: Font.TextStyle = .title) -> Font {
        .custom("EBGaramond-Medium", size: size, relativeTo: style)
    }
    static func displayItalic(_ size: CGFloat, relativeTo style: Font.TextStyle = .title) -> Font {
        .custom("EBGaramond-Italic", size: size, relativeTo: style)
    }
    /// IBM Plex Mono, used for labels and course codes.
    static func mono(_ size: CGFloat, relativeTo style: Font.TextStyle = .caption) -> Font {
        .custom("IBMPlexMono-Medium", size: size, relativeTo: style)
    }
}

/// The small spaced-out gold label that sits above headings across the site.
struct Eyebrow: View {
    let text: String
    var color: Color = Brand.gold

    var body: some View {
        Text(text.uppercased())
            .font(.mono(11))
            .tracking(1.8)
            .foregroundStyle(color)
    }
}

/// The filled call to action: gold on the navy bands, marine on paper.
struct PrimaryButtonStyle: ButtonStyle {
    var onInk = false

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.body.weight(.medium))
            .foregroundStyle(onInk ? Brand.ink : Color.white)
            .padding(.horizontal, 22)
            .frame(minHeight: 50)
            .background(onInk ? Brand.goldOnInk : Brand.marine)
            .opacity(configuration.isPressed ? 0.8 : 1)
    }
}

/// The outlined secondary action.
struct SecondaryButtonStyle: ButtonStyle {
    var onInk = false

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.body.weight(.medium))
            .foregroundStyle(onInk ? Color.white : Brand.ink)
            .padding(.horizontal, 22)
            .frame(minHeight: 50)
            .overlay(Rectangle().stroke(onInk ? Color.white.opacity(0.55) : Brand.hairline, lineWidth: 1))
            .contentShape(Rectangle())
            .opacity(configuration.isPressed ? 0.6 : 1)
    }
}

/// A ruled white card, as on the site.
struct Card<Content: View>: View {
    @ViewBuilder var content: Content

    var body: some View {
        content
            .padding(18)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Brand.surface)
            .overlay(Rectangle().stroke(Brand.hairline, lineWidth: 1))
    }
}

/// The navy band that opens the site's main pages.
struct InkBand<Content: View>: View {
    @ViewBuilder var content: Content

    var body: some View {
        VStack(alignment: .leading, spacing: 14) { content }
            .padding(.horizontal, 22)
            .padding(.vertical, 30)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(
                LinearGradient(
                    colors: [Brand.ink, Color(hex: 0x1A3552)],
                    startPoint: .leading,
                    endPoint: .topTrailing
                )
            )
    }
}

struct ProgressRule: View {
    let fraction: Double

    var body: some View {
        GeometryReader { geo in
            ZStack(alignment: .leading) {
                Rectangle().fill(Brand.hairline)
                Rectangle().fill(Brand.marine)
                    .frame(width: geo.size.width * max(0, min(1, fraction)))
            }
        }
        .frame(height: 3)
        .accessibilityHidden(true)
    }
}

enum Chrome {
    /// Navigation and tab bars in paper with a hairline, and serif titles.
    static func apply() {
        let paper = UIColor(hex: 0xFCFBF8)
        let ink = UIColor(hex: 0x101C2C)
        let hairline = UIColor(hex: 0xD9D4C8)

        let nav = UINavigationBarAppearance()
        nav.configureWithOpaqueBackground()
        nav.backgroundColor = paper
        nav.shadowColor = hairline
        var title: [NSAttributedString.Key: Any] = [.foregroundColor: ink]
        var large: [NSAttributedString.Key: Any] = [.foregroundColor: ink]
        if let font = UIFont(name: "EBGaramond-Medium", size: 20) { title[.font] = font }
        if let font = UIFont(name: "EBGaramond-Regular", size: 36) { large[.font] = font }
        nav.titleTextAttributes = title
        nav.largeTitleTextAttributes = large
        UINavigationBar.appearance().standardAppearance = nav
        UINavigationBar.appearance().scrollEdgeAppearance = nav
        UINavigationBar.appearance().compactAppearance = nav

        let tab = UITabBarAppearance()
        tab.configureWithOpaqueBackground()
        tab.backgroundColor = paper
        tab.shadowColor = hairline
        UITabBar.appearance().standardAppearance = tab
        UITabBar.appearance().scrollEdgeAppearance = tab
    }
}
