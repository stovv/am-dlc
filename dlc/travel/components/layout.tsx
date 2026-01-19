import React, { type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

type LayoutProps = {
  children?: ReactNode;
  style?: ViewStyle;
};
export const Layout = ({ children, style }: LayoutProps) => {
  return <View style={[styles.container, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
});
