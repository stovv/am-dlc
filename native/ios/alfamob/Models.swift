import Foundation
import SwiftUI

// MARK: - Offer Model
struct Offer: Identifiable {
    let id = UUID()
    let title: String
    let subtitle: String
    let color: Color
    let icon: String
}

// MARK: - Category Model
struct Category: Identifiable {
    let id = UUID()
    let name: String
    let percentage: String
    let icon: String
    let color: Color
    let bundleUrl: String
    let sheet: Bool
}

// MARK: - Investment Model
struct Investment: Identifiable {
    let id = UUID()
    let title: String
    let subtitle: String
    let amount: String?
    let color: Color
    let icon: String
}

// MARK: - Tab Model
struct TabItem: Identifiable {
    let id = UUID()
    let title: String
    let icon: String
    let badge: Int?
}

