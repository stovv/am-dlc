import Foundation
import React
import UIKit
import MapKit

@objc(FollowLocationModule)
class FollowLocationModule: NSObject {

  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }

  @objc
  func startFollowing(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    DispatchQueue.main.async {
      if let mapView = self.findMKMapView() {
        mapView.setUserTrackingMode(.followWithHeading, animated: true)
        resolve(true)
      } else {
        reject("ERROR", "MKMapView не найден", nil)
      }
    }
  }

  @objc
  func stopFollowing(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    DispatchQueue.main.async {
      if let mapView = self.findMKMapView() {
        mapView.setUserTrackingMode(.none, animated: true)
        resolve(true)
      } else {
        reject("ERROR", "MKMapView не найден", nil)
      }
    }
  }

  @objc
  func isFollowing(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    DispatchQueue.main.async {
      if let mapView = self.findMKMapView() {
        let mode = mapView.userTrackingMode
        let following = (mode == .follow || mode == .followWithHeading)
        resolve(following)
      } else {
        reject("ERROR", "MKMapView не найден", nil)
      }
    }
  }

  private func changeZoom(byFactor factor: Double, for mapView: MKMapView) {
    let currentRegion = mapView.region
    var newLatDelta = currentRegion.span.latitudeDelta * factor
    var newLonDelta = currentRegion.span.longitudeDelta * factor
    // Ограничим адекватные пределы масштаба
    newLatDelta = max(min(newLatDelta, 180.0), 0.00005)
    newLonDelta = max(min(newLonDelta, 180.0), 0.00005)

    let previousMode = mapView.userTrackingMode
    let newRegion = MKCoordinateRegion(center: currentRegion.center,
                                       span: MKCoordinateSpan(latitudeDelta: newLatDelta, longitudeDelta: newLonDelta))
    mapView.setRegion(newRegion, animated: true)
    // Восстанавливаем режим follow, если он был активен
    if previousMode == .follow || previousMode == .followWithHeading {
      mapView.setUserTrackingMode(previousMode, animated: false)
    }
  }

  @objc
  func zoomIn(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    DispatchQueue.main.async {
      if let mapView = self.findMKMapView() {
        self.changeZoom(byFactor: 0.5, for: mapView)
        resolve(true)
      } else {
        reject("ERROR", "MKMapView не найден", nil)
      }
    }
  }

  @objc
  func zoomOut(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    DispatchQueue.main.async {
      if let mapView = self.findMKMapView() {
        self.changeZoom(byFactor: 2.0, for: mapView)
        resolve(true)
      } else {
        reject("ERROR", "MKMapView не найден", nil)
      }
    }
  }

  @objc
  func startNavigationMode(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
    DispatchQueue.main.async {
      if let mapView = self.findMKMapView() {
        mapView.showsUserLocation = true
        // Включаем режим слежения с учётом поворота пользователя
        mapView.setUserTrackingMode(.followWithHeading, animated: true)

        // Настроим «навигационную» камеру: сильный наклон и минимальная высота
        let userCoord = mapView.userLocation.location?.coordinate ?? mapView.centerCoordinate
        let currentHeading = mapView.camera.heading
        let camera = MKMapCamera(lookingAtCenter: userCoord,
                                 fromDistance: 300.0,
                                 pitch: 60.0,
                                 heading: currentHeading)
        mapView.setCamera(camera, animated: true)

        // Гарантируем, что режим слежения сохранится после настройки камеры
        mapView.setUserTrackingMode(.followWithHeading, animated: false)
        resolve(true)
      } else {
        reject("ERROR", "MKMapView не найден", nil)
      }
    }
  }

  private func findMKMapView() -> MKMapView? {
    guard let windowScene = UIApplication.shared.connectedScenes.first as? UIWindowScene,
          let window = windowScene.windows.first else { return nil }

    return searchMKMapView(in: window)
  }

  private func searchMKMapView(in view: UIView) -> MKMapView? {
    if let mapView = view as? MKMapView {
      return mapView
    }
    for sub in view.subviews {
      if let found = searchMKMapView(in: sub) {
        return found
      }
    }
    return nil
  }
}


