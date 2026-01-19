import SwiftUI

struct ContentView: View {
    @State private var selectedTab = 0
    @State private var categoriesUseSheet = true
    @State private var isResettingCache = false
    @State private var cacheResetMessage: String?
    
    // Sample data
    let offers: [Offer] = [
        Offer(
            title: "Кэшбэк и сервисы",
            subtitle: "Заработать на покупках",
            color: .purple,
            icon: "creditcard.fill"
        ),
        Offer(
            title: "Золотое Яблоко",
            subtitle: "Специальные предложения",
            color: .red,
            icon: "gift.fill"
        ),
        Offer(
            title: "Партнёрские программы",
            subtitle: "Дополнительные бонусы",
            color: .blue,
            icon: "star.fill"
        )
    ]
    
    let investments: [Investment] = [
        Investment(
            title: "Цифровые финансовые активы",
            subtitle: "Инвестиции будущего",
            amount: nil,
            color: .blue,
            icon: "bitcoinsign.circle.fill"
        ),
        Investment(
            title: "Программа сбережений",
            subtitle: "",
            amount: "+1 680 000 Р",
            color: .purple,
            icon: "chart.line.uptrend.xyaxis"
        ),
        Investment(
            title: "Другие вложения",
            subtitle: "Расширенный портфель",
            amount: nil,
            color: .blue,
            icon: "briefcase.fill"
        )
    ]
    
    let tabs: [TabItem] = [
        TabItem(title: "Главный", icon: "house.fill", badge: nil),
        TabItem(title: "Платежи", icon: "creditcard.fill", badge: 2),
        TabItem(title: "Выгода", icon: "heart.fill", badge: 4),
        TabItem(title: "История", icon: "clock.fill", badge: nil),
        TabItem(title: "Чаты", icon: "message.fill", badge: nil)
    ]
    
    var body: some View {
        ZStack {
            Color(.systemGroupedBackground)
                .ignoresSafeArea()
            
            VStack(spacing: 0) {
                ScrollView {
                    VStack(spacing: 24) {
                        HeaderView()
                        
                        OffersSection(offers: offers)
                            .padding(.top, 8)

                        Toggle("Открывать категории как sheet", isOn: $categoriesUseSheet)
                            .padding(.horizontal)
                        
                        CategoriesSection(categories: [
                          Category(name: "Связь", percentage: "100%", icon: "antenna.radiowaves.left.and.right", color: .red, bundleUrl: "", sheet: categoriesUseSheet),
                            Category(name: "Мини Апп", percentage: "20%", icon: "airplane", color: .red, bundleUrl: "http://127.0.0.1:80/ios/template.hbc", sheet: categoriesUseSheet),
                          Category(name: "Тревел", percentage: "20%", icon: "airplane", color: .red, bundleUrl: "http://127.0.0.1:80/ios/travel.hbc", sheet: categoriesUseSheet),
                            Category(name: "Страховки", percentage: "10%", icon: "shield.fill", color: .red, bundleUrl: "", sheet: categoriesUseSheet),
                            Category(name: "Заправки", percentage: "7%", icon: "fuelpump.fill", color: .orange, bundleUrl: "http://127.0.0.1:80/ios/maps.hbc", sheet: categoriesUseSheet),
                            Category(name: "Рестораны", percentage: "5%", icon: "fork.knife", color: .red, bundleUrl: "", sheet: categoriesUseSheet)
                        ])
                            .padding(.vertical, 8)

                        InvestmentsSection(investments: investments)
                            .padding(.bottom, 20)
                      
                      Button {
                          guard isResettingCache == false else { return }
                          isResettingCache = true
                          cacheResetMessage = nil

                          RNBundleCache.shared.resetCache { result in
                              DispatchQueue.main.async {
                                  isResettingCache = false
                                  switch result {
                                  case .success:
                                      cacheResetMessage = "Кеш RNBundleCache очищен"
                                  case .failure(let error):
                                      cacheResetMessage = "Ошибка сброса кеша: \(error.localizedDescription)"
                                  }
                              }
                          }
                      } label: {
                          HStack(spacing: 8) {
                              if isResettingCache {
                                  ProgressView()
                              } else {
                                  Image(systemName: "arrow.counterclockwise")
                              }
                              Text(isResettingCache ? "Сбрасываем кеш..." : "Сбросить кеш RN")
                                  .fontWeight(.semibold)
                          }
                          .frame(maxWidth: .infinity)
                      }
                      .buttonStyle(.borderedProminent)
                      .padding(.horizontal)

                      if let message = cacheResetMessage {
                          Text(message)
                              .font(.footnote)
                              .foregroundColor(.secondary)
                              .padding(.horizontal)
                      }
                    }
                }
                
                BottomNavigationBar(selectedTab: $selectedTab, tabs: tabs)
            }
        }
    }
}

#Preview {
    ContentView()
}
