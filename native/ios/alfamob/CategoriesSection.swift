import SwiftUI

struct CategoriesSection: View {
    let categories: [Category]
    
    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 20) {
                ForEach(categories) { category in
                    CategoryItem(category: category)
                }
            }
            .padding(.horizontal)
        }
    }
}

struct CategoryItem: View {
    let category: Category
    @State private var isLoading: Bool = false
    @State private var showingReactNative = false
    @State private var preparedController: ReactViewController? = nil
    @State private var errorMessage: String? = nil

    private func message(for error: Error) -> String {
        // "Сервис недоступен" — когда бандл не удалось загрузить (сеть/5xx)
        if let urlError = error as? URLError {
            switch urlError.code {
            case .notConnectedToInternet,
                 .cannotFindHost,
                 .cannotConnectToHost,
                 .networkConnectionLost,
                 .timedOut,
                 .dnsLookupFailed,
                 .internationalRoamingOff,
                 .callIsActive,
                 .dataNotAllowed:
                return "Кажется сервис пока недоступен"
            default:
                break
            }
        }
        if let cacheError = error as? RNBundleCache.RNBundleCacheError {
            switch cacheError {
            case .httpStatus(let code) where (500...599).contains(code):
                return "Кажется сервис пока недоступен"
            default:
                break
            }
        }
        return "Неизвестная ошибка"
    }

    @ViewBuilder
    private var errorScreen: some View {
        VStack(spacing: 12) {
            Circle()
                .fill(Color(.systemGray5))
                .frame(width: 64, height: 64)
                .overlay {
                    Image(systemName: "exclamationmark.triangle.fill")
                        .font(.title3)
                        .foregroundColor(.orange)
                }

            Text(errorMessage ?? "Неизвестная ошибка")
                .font(.callout)
                .foregroundColor(.secondary)
                .multilineTextAlignment(.center)
                .padding(.horizontal, 24)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color(.systemBackground))
    }
    
    var body: some View {
        VStack(spacing: 8) {
            Circle()
                .fill(
                    LinearGradient(
                        colors: [category.color.opacity(0.8), category.color.opacity(0.6)],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    )
                )
                .frame(width: 60, height: 60)
                .overlay {
                    ZStack {
                        Image(systemName: category.icon)
                            .font(.title3)
                            .foregroundColor(.white)
                            .blur(radius: isLoading ? 3 : 0)
                        if isLoading {
                            ProgressView()
                        }
                    }
                }
            
            VStack(spacing: 2) {
                Text(category.name)
                    .font(.caption)
                    .foregroundColor(.primary)
                
                Text("до \(category.percentage)")
                    .font(.caption2)
                    .foregroundColor(.secondary)
            }
        }
        .frame(width: 70)
        .onTapGesture {
            guard isLoading == false else { return }
            isLoading = true
            errorMessage = nil

            guard let remoteURL = URL(string: category.bundleUrl) else {
                self.isLoading = false
                self.errorMessage = "Неизвестная ошибка"
                self.showingReactNative = true
                return
            }
            
            RNBundleCache.shared.fetchOrGet(from: remoteURL) { result in
                switch result {
                case .failure(let error):
                    DispatchQueue.main.async {
                        self.errorMessage = self.message(for: error)
                        self.preparedController = nil
                        self.showingReactNative = true
                        self.isLoading = false
                    }
                case .success(let localURL):
                    DispatchQueue.main.async {
                        let localPath = localURL.absoluteString
                        var controllerRef: ReactViewController? = nil
                        let controller = ReactViewController(url: localPath) {
                            DispatchQueue.main.async {
                                if let c = controllerRef {
                                    self.preparedController = c
                                    self.showingReactNative = true
                                }
                                self.isLoading = false
                            }
                        }
                        controllerRef = controller
                        controller.preload()
                        self.preparedController = controller
                    }
                }
            }
        }
        .sheet(isPresented: Binding(
            get: { category.sheet && showingReactNative },
            set: { showingReactNative = $0 }
        )) {
            VStack(spacing: 0) {
                if let controller = preparedController {
                    PreparedReactNativeViewControllerRepresentable(controller: controller)
                        .ignoresSafeArea()
                } else if errorMessage != nil {
                    errorScreen
                } else {
                    // Фолбэк на случай, если контроллер внезапно не подготовлен
                    Text("Не удалось загрузить экран")
                }
            }
        }
        .fullScreenCover(isPresented: Binding(
            get: { !category.sheet && showingReactNative },
            set: { showingReactNative = $0 }
        )) {
            if let controller = preparedController {
                PreparedReactNativeViewControllerRepresentable(controller: controller)
                    .ignoresSafeArea()
            } else if errorMessage != nil {
                errorScreen
            } else {
                Text("Не удалось загрузить экран")
            }
        }
    }
}

#Preview {
    CategoriesSection(categories: [
        Category(name: "Связь", percentage: "100%", icon: "antenna.radiowaves.left.and.right", color: .red, bundleUrl: "", sheet: true),
        Category(name: "Тревел", percentage: "20%", icon: "airplane", color: .red, bundleUrl: "", sheet: false),
        Category(name: "Страховки", percentage: "10%", icon: "shield.fill", color: .red, bundleUrl: "", sheet: true)
    ])
    .background(Color(.systemBackground))
}

// Error reading bundle /Users/dstavrov/Library/Developer/CoreSimulator/Devices/FC6AD7BB-6390-4ACA-A389-61007077BCEC/data/Containers/Data/Application/49E51AFC-9C1A-4403-BC3B-F271B3146142/Library/Application Support/RNBundleCache/aHR0cHM6Ly9kY2JiMTZhYi1lODM0LTQxNDUtOTRhMy1lNjYzZjExNDRjNzYuc2Vsc3RvcmFnZS5ydS9pbmRleC1kYWRiMGM1ZmI1YjY5NmFkZDg5OTExNGVhM2FmNWQxOS5oYmM=.hbc


