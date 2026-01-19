import {StyleSheet, Text, View, TouchableOpacity, Animated, Easing, Vibration, Button} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import React, {useEffect, useRef} from "react";
import { Logo } from "../components/logo";
import { HostNavigation } from '@am/native-modules';

export default function Home() {
  const { top: paddingTop, bottom: paddingBottom } = useSafeAreaInsets();
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.08,
        duration: 240,
        easing: Easing.bezier(0.4, 0, 0.2, 1),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 220,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1.12,
        duration: 180,
        easing: Easing.bezier(0.55, 0, 0.55, 0.2),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 260,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.delay(240),
    ]);

    const loop = Animated.loop(pulse, { resetBeforeIteration: true });
    loop.start();

    const vibrationInterval = setInterval(() => {
      Vibration.vibrate([0, 35, 80, 35]);
    }, 1100);

    return () => {
      loop.stop();
      scale.stopAnimation();
      clearInterval(vibrationInterval);
      Vibration.cancel();
    };
  }, [scale]);

  return (
      <View style={[styles.container, { paddingTop, paddingBottom }]}>
          <View style={styles.headerContainer}>
              <Button title="Выйти из миниапа" onPress={HostNavigation.close} />
          </View>
          <View style={styles.logoWrapper}>
              <View style={styles.logoContainer}>
                  <View style={styles.header}>
                      <Animated.View style={[styles.logoContainer, { transform: [{ scale }] }]}>
                          <Logo />
                      </Animated.View>
                  </View>
                  <Text style={styles.title}>MiniApp ReactNative Template</Text>
              </View>
          </View>
      </View>
  );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerContainer: {
        backgroundColor: "#fff",
        width: '100%',
        justifyContent: 'flex-start',
        flexDirection: 'row',
    },
    logoWrapper: {
        height: '100%',
        flexDirection: 'column',
        justifyContent: 'center',
    },
    header: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center'
    },
    logoContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        textAlign: 'center',
        fontSize: 24
    },
    description: {

    }
});