import SwiftUI

struct PartnerIconView: View {
    @State private var showingReactNative = false
    @State private var isLoading: Bool = false
    @State private var preparedController: ReactViewController? = nil

    let name: String
    let percent: String
    let color: Color
    let url: String

    var body: some View {
        ZStack {
            VStack(spacing: 4) {
                Circle()
                    .fill(color.opacity(0.2))
                    .frame(width: 56, height: 56)
                    .overlay(
                        ZStack {
                            Text(String(name.prefix(1)))
                                .font(.title).bold()
                                .foregroundColor(color)
                                .opacity(isLoading ? 0 : 1)
                            if isLoading {
                                ProgressView()
                            }
                        }
                    )
                Text(name)
                    .font(.caption)
                Text(percent)
                    .font(.caption2)
                    .foregroundColor(.gray)
            }
            .frame(width: 70)
        }
        .contentShape(Rectangle())
        .onTapGesture {
            guard isLoading == false else { return }
            isLoading = true

            guard let remoteURL = URL(string: url) else {
                self.isLoading = false
                return
            }

            RNBundleCache.shared.fetchOrGet(from: remoteURL) { result in
                switch result {
                case .failure:
                    DispatchQueue.main.async { self.isLoading = false }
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
        .background(
            NavigationLink(
                destination:
                    Group {
                        if let controller = preparedController {
                            PreparedReactNativeViewControllerRepresentable(controller: controller)
                                .navigationBarBackButtonHidden()
                        }
                    },
                isActive: $showingReactNative,
                label: { EmptyView() }
            ).hidden()
        )
        .buttonStyle(PlainButtonStyle())
    }
}

struct PartnerIconSheet: View {
    @State private var showingReactNative = false

    let name: String
    let percent: String
    let color: Color
    let url: String

    var body: some View {
        VStack(spacing: 4) {
            Circle()
                .fill(color.opacity(0.2))
                .frame(width: 56, height: 56)
                .overlay(Text(String(name.prefix(1))).font(.title).bold().foregroundColor(color))
            Text(name)
                .font(.caption)
            Text(percent)
                .font(.caption2)
                .foregroundColor(.gray)
        }
        .frame(width: 70)
        .onTapGesture {
            showingReactNative = true
        }.sheet(isPresented: $showingReactNative) {
            RNView(url: url).navigationBarBackButtonHidden()
        }
    }
}
