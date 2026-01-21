package com.am.nativemodules;

import android.app.Activity;
import android.view.View;
import android.view.ViewGroup;
import androidx.annotation.NonNull;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.UiThreadUtil;
import com.google.android.gms.maps.GoogleMap;
import com.google.android.gms.maps.MapView;
import com.google.android.gms.maps.OnMapReadyCallback;

public class FollowLocationModule extends ReactContextBaseJavaModule {

    private GoogleMap googleMap;
    private boolean isFollowing = false;

    public FollowLocationModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @NonNull
    @Override
    public String getName() {
        return "FollowLocationModule";
    }

    private MapView findMapView(View view) {
        if (view instanceof MapView) {
            return (MapView) view;
        }
        if (view instanceof ViewGroup) {
            ViewGroup group = (ViewGroup) view;
            for (int i = 0; i < group.getChildCount(); i++) {
                MapView found = findMapView(group.getChildAt(i));
                if (found != null) {
                    return found;
                }
            }
        }
        return null;
    }

    private MapView findMapView() {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity != null) {
            View rootView = currentActivity.getWindow().getDecorView().getRootView();
            return findMapView(rootView);
        }
        return null;
    }

    private void getMapAsync(MapView mapView, MapCallback callback) {
        mapView.getMapAsync(new OnMapReadyCallback() {
            @Override
            public void onMapReady(GoogleMap map) {
                googleMap = map;
                callback.onMapReady(map);
            }
        });
    }

    private interface MapCallback {
        void onMapReady(GoogleMap map);
    }

    @ReactMethod
    public void startFollowing(Promise promise) {
        UiThreadUtil.runOnUiThread(() -> {
            MapView mapView = findMapView();
            if (mapView != null) {
                getMapAsync(mapView, (map) -> {
                    try {
                        // Включаем отображение местоположения и режим следования
                        map.setMyLocationEnabled(true);
                        map.getUiSettings().setMyLocationButtonEnabled(false);
                        isFollowing = true;
                        promise.resolve(true);
                    } catch (SecurityException e) {
                        promise.reject("ERROR", "Разрешение на местоположение не предоставлено: " + e.getMessage());
                    }
                });
            } else {
                promise.reject("ERROR", "MapView не найден");
            }
        });
    }

    @ReactMethod
    public void stopFollowing(Promise promise) {
        UiThreadUtil.runOnUiThread(() -> {
            MapView mapView = findMapView();
            if (mapView != null) {
                getMapAsync(mapView, (map) -> {
                    map.setMyLocationEnabled(false);
                    isFollowing = false;
                    promise.resolve(true);
                });
            } else {
                promise.reject("ERROR", "MapView не найден");
            }
        });
    }

    @ReactMethod
    public void isFollowing(Promise promise) {
        UiThreadUtil.runOnUiThread(() -> {
            promise.resolve(isFollowing);
        });
    }

    @ReactMethod
    public void zoomIn(Promise promise) {
        UiThreadUtil.runOnUiThread(() -> {
            MapView mapView = findMapView();
            if (mapView != null) {
                getMapAsync(mapView, (map) -> {
                    map.animateCamera(
                        com.google.android.gms.maps.CameraUpdateFactory.zoomIn()
                    );
                    promise.resolve(true);
                });
            } else {
                promise.reject("ERROR", "MapView не найден");
            }
        });
    }

    @ReactMethod
    public void zoomOut(Promise promise) {
        UiThreadUtil.runOnUiThread(() -> {
            MapView mapView = findMapView();
            if (mapView != null) {
                getMapAsync(mapView, (map) -> {
                    map.animateCamera(
                        com.google.android.gms.maps.CameraUpdateFactory.zoomOut()
                    );
                    promise.resolve(true);
                });
            } else {
                promise.reject("ERROR", "MapView не найден");
            }
        });
    }

    @ReactMethod
    public void startNavigationMode(Promise promise) {
        UiThreadUtil.runOnUiThread(() -> {
            MapView mapView = findMapView();
            if (mapView != null) {
                getMapAsync(mapView, (map) -> {
                    try {
                        // Включаем отображение местоположения
                        map.setMyLocationEnabled(true);
                        map.getUiSettings().setMyLocationButtonEnabled(false);
                        
                        // Настраиваем камеру для навигационного режима
                        if (map.getMyLocation() != null) {
                            com.google.android.gms.maps.model.CameraPosition cameraPosition = 
                                new com.google.android.gms.maps.model.CameraPosition.Builder()
                                    .target(new com.google.android.gms.maps.model.LatLng(
                                        map.getMyLocation().getLatitude(),
                                        map.getMyLocation().getLongitude()
                                    ))
                                    .zoom(18)
                                    .tilt(60)
                                    .bearing(0)
                                    .build();
                            map.animateCamera(
                                com.google.android.gms.maps.CameraUpdateFactory.newCameraPosition(cameraPosition)
                            );
                        }
                        
                        isFollowing = true;
                        promise.resolve(true);
                    } catch (SecurityException e) {
                        promise.reject("ERROR", "Разрешение на местоположение не предоставлено: " + e.getMessage());
                    }
                });
            } else {
                promise.reject("ERROR", "MapView не найден");
            }
        });
    }
}
