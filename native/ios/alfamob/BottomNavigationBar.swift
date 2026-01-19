import SwiftUI

struct BottomNavigationBar: View {
    @Binding var selectedTab: Int
    let tabs: [TabItem]
    
    var body: some View {
        HStack {
            ForEach(Array(tabs.enumerated()), id: \.element.id) { index, tab in
                Button(action: {
                    selectedTab = index
                }) {
                    VStack(spacing: 4) {
                        ZStack {
                            Image(systemName: tab.icon)
                                .font(.system(size: 22))
                                .foregroundColor(selectedTab == index ? .red : .gray)
                            
                            if let badge = tab.badge, badge > 0 {
                                Text("\(badge)")
                                    .font(.caption2)
                                    .fontWeight(.bold)
                                    .foregroundColor(.white)
                                    .padding(4)
                                    .background(Color.red)
                                    .clipShape(Circle())
                                    .offset(x: 12, y: -12)
                            }
                        }
                        
                        Text(tab.title)
                            .font(.caption)
                            .foregroundColor(selectedTab == index ? .red : .gray)
                    }
                    .frame(maxWidth: .infinity)
                }
            }
        }
        .padding(.vertical, 8)
        .background(Color(.systemBackground))
        .shadow(color: Color.black.opacity(0.1), radius: 10, x: 0, y: -5)
    }
}

#Preview {
    BottomNavigationBar(
        selectedTab: .constant(0),
        tabs: [
            TabItem(title: "Главный", icon: "house.fill", badge: nil),
            TabItem(title: "Платежи", icon: "creditcard.fill", badge: 2),
            TabItem(title: "Выгода", icon: "heart.fill", badge: 4),
            TabItem(title: "История", icon: "clock.fill", badge: nil),
            TabItem(title: "Чаты", icon: "message.fill", badge: nil)
        ]
    )
}

