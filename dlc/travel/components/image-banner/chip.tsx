import type { ReactNode } from 'react';
import { Image, type ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import type { SvgProps } from 'react-native-svg';
import ChipWrapper from './chip-wrapper';

export type ChipProps = {
  icon?: (props: SvgProps) => ReactNode;
  text: string;
};
export const Chip = ({ text, icon: Icon }: ChipProps) => {
  return (
    <ChipWrapper style={styles.container}>
      {Icon && <Icon color="#E7E8EB" />}
      <Text style={styles.text}>{text}</Text>
    </ChipWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    height: 24,
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    gap: 4,
  },
  text: {
    color: '#E7E8EB',
    fontSize: 12,
    fontWeight: 500,
  },
});
