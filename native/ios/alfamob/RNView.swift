import SwiftUI

struct RNView: View {
    let url: String;
    var body: some View {
        ReactNativeViewControllerRepresentable(url: url)
            .ignoresSafeArea()
    }
    
}


struct ReactNativeViewControllerRepresentable: UIViewControllerRepresentable {
    let url: String

    func makeUIViewController(context: Context) -> ReactViewController {
        return ReactViewController(url: url)
    }

    func updateUIViewController(_ uiViewController: ReactViewController, context: Context) {}
}

struct PreparedReactNativeViewControllerRepresentable: UIViewControllerRepresentable {
    let controller: ReactViewController

    func makeUIViewController(context: Context) -> ReactViewController {
        return controller
    }

    func updateUIViewController(_ uiViewController: ReactViewController, context: Context) {}
}


#Preview {
    RNView(url: "https://dcbb16ab-e834-4145-94a3-e663f1144c76.selstorage.ru/index-4feb8f789cee8744d9724f26e008f717.hbc")
}
