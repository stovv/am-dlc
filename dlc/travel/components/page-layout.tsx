import React, { type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Header from './header';

type PageLayoutProps = {
  children?: ReactNode;
};
export const PageLayout = ({ children }: PageLayoutProps) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <Header />
      {children}
      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  bottomSpacer: {
    height: 100,
  },
});
