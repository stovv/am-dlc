import UIKit
import React
import Expo
import ReactAppDependencyProvider
import React_RCTAppDelegate
import Foundation

final class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
    private let bundleUrl: URL

    init(bundleUrl: URL) {
        self.bundleUrl = bundleUrl
        super.init()
    }

    override func bundleURL() -> URL? {
        return bundleUrl
    }
}

class ReactViewController: UIViewController {
    private var url: String
    private var reactNativeFactory: RCTReactNativeFactory?
    private var reactNativeFactoryDelegate: ReactNativeDelegate?
    private let onReady: (() -> Void)?
    private var didCallReady: Bool = false

    init(url: String, onReady: (() -> Void)? = nil) {
        RCTDevLoadingView.setEnabled(false)
        self.url = url
        self.onReady = onReady
        super.init(nibName: nil, bundle: nil)
    }

    required init?(coder: NSCoder) {
        RCTDevLoadingView.setEnabled(false)
        self.url = ""
        self.onReady = nil
        super.init(coder: coder)
    }

    // Запускает подготовку и загрузку RN до показа экрана
    public func preload() {
        self.loadViewIfNeeded()
    }

    override func viewDidLoad() {
        super.viewDidLoad()

        guard let jsBundleLocation = URL(string: url) else {
            assertionFailure("Invalid JS bundle URL: \(url)")
            return
        }

        let delegate = ReactNativeDelegate(bundleUrl: jsBundleLocation)
        delegate.dependencyProvider = RCTAppDependencyProvider()
        let factory = RCTReactNativeFactory(delegate: delegate)

        self.reactNativeFactoryDelegate = delegate
        self.reactNativeFactory = factory


        let userInfo: [String: Any] = [
            "authToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0N",
            "name": "Инокентий",
            "lastName": "Филатов",
        ];
        let rootView = factory.rootViewFactory.view(withModuleName: "main", initialProperties: userInfo)
        self.view = rootView

        // Сигналы готовности (без полноэкранного лоадера)
        let callReadyOnce: () -> Void = { [weak self] in
            guard let self = self, self.didCallReady == false else { return }
            self.didCallReady = true
            self.onReady?()
        }

        NotificationCenter.default.addObserver(forName: NSNotification.Name("RCTContentDidAppearNotification"), object: nil, queue: .main) { _ in
            callReadyOnce()
        }

        NotificationCenter.default.addObserver(forName: NSNotification.Name("RCTJavaScriptDidLoadNotification"), object: nil, queue: .main) { _ in
            callReadyOnce()
        }

        // Фолбэк на случай отсутствия уведомлений
        DispatchQueue.main.asyncAfter(deadline: .now() + 10) {
            callReadyOnce()
        }
    }
}

final class RNBundleCache {
    static let shared = RNBundleCache()

    private init() {}

    enum RNBundleCacheError: LocalizedError {
        case httpStatus(code: Int)

        var errorDescription: String? {
            switch self {
            case .httpStatus(let code):
                return "HTTP \(code)"
            }
        }
    }

    private func cacheDirectory() throws -> URL {
        let appSupport = try FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true)
        let dir = appSupport.appendingPathComponent("RNBundleCache", isDirectory: true)
        if FileManager.default.fileExists(atPath: dir.path) == false {
            try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        }
        return dir
    }

    private func filename(for remoteURL: URL) -> String {
        // Простое хеширование на базе абсолютной строки URL
        let key = remoteURL.absoluteString
        let name = key.data(using: .utf8)?.base64EncodedString() ?? UUID().uuidString
        // Сохраняем расширение, если есть (.js/.hbc)
        let ext = remoteURL.pathExtension
        return ext.isEmpty ? name : name + "." + ext
    }

    func localURLIfCached(for remoteURL: URL) -> URL? {
        do {
            let dir = try cacheDirectory()
            let file = dir.appendingPathComponent(filename(for: remoteURL))
            return FileManager.default.fileExists(atPath: file.path) ? file : nil
        } catch {
            return nil
        }
    }

    func resetCache(completion: @escaping (Result<Void, Error>) -> Void) {
        DispatchQueue.global(qos: .utility).async {
            do {
                let dir = try self.cacheDirectory()
                let contents = try FileManager.default.contentsOfDirectory(at: dir, includingPropertiesForKeys: nil)
                for item in contents {
                    try FileManager.default.removeItem(at: item)
                }
                completion(.success(()))
            } catch {
                completion(.failure(error))
            }
        }
    }

    func fetchOrGet(from remoteURL: URL, completion: @escaping (Result<URL, Error>) -> Void) {
        // Если уже есть кеш — сразу возвращаем
        if let cached = localURLIfCached(for: remoteURL) {
            completion(.success(cached))
            return
        }

        // Иначе качаем и сохраняем
        let task = URLSession.shared.downloadTask(with: remoteURL) { tempURL, response, error in
            if let error = error {
                completion(.failure(error))
                return
            }

            if let http = response as? HTTPURLResponse, (200...299).contains(http.statusCode) == false {
                completion(.failure(RNBundleCacheError.httpStatus(code: http.statusCode)))
                return
            }

            guard let tempURL = tempURL else {
                completion(.failure(NSError(domain: "RNBundleCache", code: -1, userInfo: [NSLocalizedDescriptionKey: "No temp file"])) )
                return
            }
            do {
                let dir = try self.cacheDirectory()
                let finalURL = dir.appendingPathComponent(self.filename(for: remoteURL))
                // Перезаписываем, если вдруг есть
                if FileManager.default.fileExists(atPath: finalURL.path) {
                    try FileManager.default.removeItem(at: finalURL)
                }
                try FileManager.default.moveItem(at: tempURL, to: finalURL)
                completion(.success(finalURL))
            } catch {
                completion(.failure(error))
            }
        }
        task.resume()
    }
}
