import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const useDLCInsets = () => {
  const insets = useSafeAreaInsets();
  const openedInBottomSheet = insets.top === 0;

  return {
    ...insets,
    top: openedInBottomSheet ? 16 : insets.top,
  };
};
