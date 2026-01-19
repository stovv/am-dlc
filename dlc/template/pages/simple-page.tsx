import React, { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Confetti } from '../components/confetti';

export default function SimplePage() {
  const { top: paddingTop, bottom: paddingBottom } = useSafeAreaInsets();
  const [show, setShow] = useState(false);

  return (
    <View style={[styles.container, { paddingTop, paddingBottom }]}>
      <View style={styles.header}>
        <Button disabled={show} title="Конфетти" onPress={() => setShow(true)} />
      </View>
      {show && (
        <Confetti
          onFinish={() => {
            setShow(false);
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#fff',
    position: 'relative',
  },

  header: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
