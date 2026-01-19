import SwiftUI

struct InvestmentsSection: View {
    let investments: [Investment]
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text("Инвестиции")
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
                    ForEach(investments) { investment in
                        InvestmentCard(investment: investment)
                    }
                }
                .padding(.horizontal)
            }
        }
    }
}

struct InvestmentCard: View {
    let investment: Investment
    
    var body: some View {
        RoundedRectangle(cornerRadius: 16)
            .fill(
                LinearGradient(
                    colors: [investment.color.opacity(0.8), investment.color.opacity(0.6)],
                    startPoint: .topLeading,
                    endPoint: .bottomTrailing
                )
            )
            .frame(width: 280, height: 140)
            .shadow(color: investment.color.opacity(0.3), radius: 10, x: 0, y: 5)
            .overlay {
                HStack {
                    VStack(alignment: .leading, spacing: 8) {
                        Text(investment.title)
                            .font(.headline)
                            .fontWeight(.bold)
                            .foregroundColor(.white)
                        
                        if let amount = investment.amount {
                            Text(amount)
                                .font(.title3)
                                .fontWeight(.semibold)
                                .foregroundColor(.white)
                        } else {
                            Text(investment.subtitle)
                                .font(.subheadline)
                                .foregroundColor(.white.opacity(0.9))
                        }
                    }
                    
                    Spacer()
                    
                    Image(systemName: investment.icon)
                        .font(.system(size: 40))
                        .foregroundColor(.white.opacity(0.8))
                }
                .padding()
            }
    }
}

#Preview {
    InvestmentsSection(investments: [
        Investment(title: "Цифровые финансовые активы", subtitle: "Инвестиции будущего", amount: nil, color: .blue, icon: "bitcoinsign.circle.fill"),
        Investment(title: "Программа сбережений", subtitle: "", amount: "+1 680 000 Р", color: .purple, icon: "chart.line.uptrend.xyaxis")
    ])
    .background(Color(.systemBackground))
}

