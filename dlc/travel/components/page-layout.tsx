import React, { type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Header from './header';

type PageLayoutProps = {
  children?: ReactNode;
  scroll?: boolean;
};
export const PageLayout = ({ children, scroll = true }: PageLayoutProps) => {
  const PageView = scroll ? ScrollView : View;

  return (
    <PageView showsVerticalScrollIndicator={false} style={styles.container}>
      <Header />
      {children}
      <View style={styles.bottomSpacer} />
    </PageView>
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
