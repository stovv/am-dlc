import { type RouteProp, useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import WebView, { type WebViewNavigation } from 'react-native-webview';
import Header from '../../../components/header';
import type { RootParamList } from '../../../types';

export default function Browser({
  route,
}: { route?: RouteProp<RootParamList, 'Browser'> }) {
  const navigation = useNavigation();
  const webViewRef = useRef<WebView>(null);
  const [canGoBack, setCanGoBack] = React.useState(false);
  const screenWidth = Dimensions.get('window').width;
  const translateX = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const startXRef = useRef<number>(0);
  const isAnimatingRef = useRef(false);

  const handleNavigationStateChange = (navState: WebViewNavigation) => {
    if (navState.url === route?.params?.uri) {
      setCanGoBack(false);
      return;
    }

    setCanGoBack(navState.canGoBack);
  };

  useEffect(() => {
    navigation.setOptions({ gestureEnabled: !canGoBack });

    return () => {
      navigation.setOptions({ gestureEnabled: true });
    };
  }, [canGoBack]);

  const webViewGesture = Gesture.Native();

  const animateBack = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    Animated.parallel([
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }),
      Animated.spring(opacity, {
        toValue: 1,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }),
    ]).start(() => {
      isAnimatingRef.current = false;
    });
  };

  const animateForward = (callback: () => void) => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    Animated.parallel([
      Animated.timing(translateX, {
        toValue: screenWidth,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0.3,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => {
      translateX.setValue(0);
      opacity.setValue(1);
      isAnimatingRef.current = false;
      callback();
    });
  };

  const backGesture = Gesture.Pan()
    .activeOffsetX([10, 200])
    .failOffsetY([-20, 20])
    .enabled(canGoBack)
    .onStart((event) => {
      if (isAnimatingRef.current) return;

      startXRef.current = event.x;
    })
    .onUpdate((event) => {
      if (isAnimatingRef.current) return;

      const translationX = Math.max(0, Math.min(event.translationX, screenWidth));
      translateX.setValue(translationX);

      const progress = translationX / screenWidth;
      opacity.setValue(1 - progress * 0.7);
    })
    .onEnd((event) => {
      if (isAnimatingRef.current) return;

      const startedFromLeftEdge = startXRef.current <= 30;
      const threshold = Math.max(80, screenWidth * 0.25);
      const swipeDistance = event.translationX;

      if (startedFromLeftEdge && swipeDistance > threshold && canGoBack) {
        animateForward(() => {
          webViewRef.current?.goBack();
        });
      } else {
        animateBack();
      }
    })
    .simultaneousWithExternalGesture(webViewGesture);

  return (
    <>
      <Header />
      <View style={styles.container}>
        <View style={styles.background} />
        <GestureDetector gesture={backGesture}>
          <GestureDetector gesture={webViewGesture}>
            <Animated.View
              style={[
                styles.animatedContainer,
                {
                  transform: [{ translateX }],
                  opacity,
                },
              ]}
            >
              <WebView
                ref={webViewRef}
                style={styles.webView}
                hideKeyboardAccessoryView
                onNavigationStateChange={handleNavigationStateChange}
                javaScriptEnabled
                domStorageEnabled
                startInLoadingState
                scalesPageToFit
                showsVerticalScrollIndicator={false}
                source={{
                  uri: route?.params?.uri ?? 'about:url',
                }}
                contentInset={{
                  // Контент не адаптирован под таб-бар, нужен отступ
                  bottom: 80,
                }}
                webviewDebuggingEnabled={__DEV__}
              />
            </Animated.View>
          </GestureDetector>
        </GestureDetector>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    overflow: 'hidden',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#f5f5f5',
  },
  animatedContainer: {
    flex: 1,
    width: '100%',
  },
  webView: {
    flex: 1,
    width: '100%',
    paddingBottom: 100,
  },
});
