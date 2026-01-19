import { BlurView } from 'expo-blur';
import type { ReactNode } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';

type ChipWrapperProps = {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
};
const ChipWrapper = ({ children, style }: ChipWrapperProps) => {
  return (
    <View style={{ overflow: 'hidden', borderRadius: 16 }}>
      <BlurView intensity={80} tint="dark" style={style}>
        {children}
      </BlurView>
    </View>
  );
};

export default ChipWrapper;
