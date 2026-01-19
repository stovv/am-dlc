import SwiftUI

struct OffersSection: View {
    let offers: [Offer]
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text("Альфа-Выгодно")
                    .font(.title2)
                    .fontWeight(.bold)
                
                Image(systemName: "chevron.right")
                    .font(.caption)
                    .foregroundColor(.secondary)
                
                Spacer()
            }
            .padding(.horizontal)
            
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 12) {
                    ForEach(offers) { offer in
                        OfferCard(offer: offer)
                    }
                }
                .padding(.horizontal)
            }
        }
    }
}

struct OfferCard: View {
    let offer: Offer
    
    var body: some View {
        RoundedRectangle(cornerRadius: 16)
            .fill(
                LinearGradient(
                    colors: [offer.color.opacity(0.8), offer.color.opacity(0.6)],
                    startPoint: .topLeading,
                    endPoint: .bottomTrailing
                )
            )
            .frame(width: 280, height: 140)
            .shadow(color: offer.color.opacity(0.3), radius: 10, x: 0, y: 5)
            .overlay {
                HStack {
                    VStack(alignment: .leading, spacing: 8) {
                        Text(offer.title)
                            .font(.headline)
                            .fontWeight(.bold)
                            .foregroundColor(.white)
                        
                        Text(offer.subtitle)
                            .font(.subheadline)
                            .foregroundColor(.white.opacity(0.9))
                    }
                    
                    Spacer()
                    
                    Image(systemName: offer.icon)
                        .font(.system(size: 40))
                        .foregroundColor(.white.opacity(0.8))
                }
                .padding()
            }
    }
}

#Preview {
    OffersSection(offers: [
        Offer(title: "Кэшбэк и сервисы", subtitle: "Заработать на покупках", color: .purple, icon: "creditcard.fill"),
        Offer(title: "Золотое Яблоко", subtitle: "Специальные предложения", color: .red, icon: "gift.fill")
    ])
    .background(Color(.systemBackground))
}

