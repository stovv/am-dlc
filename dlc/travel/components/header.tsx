import { HostNavigation } from '@am/native-modules/navigation';
import React from 'react';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useDLCInsets } from '../hooks/use-dlc-insets';
import { CrossIcon } from './icons';

export default function Header() {
  const insets = useDLCInsets();

  if (process.env.EXPO_PUBLIC_IS_DLC === 'true' && Platform.OS !== 'web') {
    // Шапка для встроенного в АМ приложения
    return (
      <View
        style={[
          styles.container,
          {
            paddingTop: insets.top,
          },
        ]}
      >
        <TouchableOpacity style={styles.closeButton} onPress={HostNavigation.close}>
          <CrossIcon />
        </TouchableOpacity>
      </View>
    );
  }

  // Шалка для локальной разработки и web-а
  return <View style={[{ paddingTop: insets.top }]} />;
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#fff',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 240,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F3F5',
  },
});
