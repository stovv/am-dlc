package com.am.nativemodules;

import android.app.Activity;
import androidx.annotation.NonNull;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.UiThreadUtil;

public class HostNavigationModule extends ReactContextBaseJavaModule {

    public HostNavigationModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @NonNull
    @Override
    public String getName() {
        return "HostNavigationModule";
    }

    @ReactMethod
    public void close(Promise promise) {
        UiThreadUtil.runOnUiThread(() -> {
            Activity currentActivity = getCurrentActivity();
            if (currentActivity != null) {
                // Пытаемся закрыть Activity (finish)
                currentActivity.finish();
                promise.resolve(true);
            } else {
                promise.reject("ERROR", "Activity не найдена");
            }
        });
    }
}
