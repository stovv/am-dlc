import { GlassView } from 'expo-glass-effect';
import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

type ChipWrapperProps = {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
};
const ChipWrapper = ({ children, style }: ChipWrapperProps) => {
  return (
    <GlassView
      tintColor="rgba(4, 4, 21, 0.47)"
      glassEffectStyle="clear"
      style={[{ borderRadius: 16 }, style]}
    >
      {children}
    </GlassView>
  );
};

export default ChipWrapper;
