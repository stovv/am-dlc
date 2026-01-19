import {} from 'expo-linear-gradient';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import {
  Image,
  ImageBackground,
  type ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { TrainIcon } from '../icons/train-icon';
import { Chip, type ChipProps } from './chip';

type ImageBannerProps = {
  image: ImageSourcePropType;
  chips: ChipProps[];
  children?: ReactNode;
};
export const ImageBanner = ({ image, children, chips }: ImageBannerProps) => {
  return (
    <ImageBackground source={image} style={styles.container}>
      <LinearGradient
        colors={['#00000000', '#00000090']}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 0, y: 1 }}
        style={styles.backdrop}
      >
        <View style={styles.chips}>
          {chips.map((chipProps, index) => (
            <Chip {...chipProps} key={`${chipProps.text}-${index}`} />
          ))}
        </View>
        <View style={styles.content}>{children}</View>
      </LinearGradient>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 220,
    height: 300,
    borderRadius: 24,
    overflow: 'hidden',
  },
  chips: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 4,
    paddingTop: 12,
    paddingLeft: 12,
  },
  backdrop: {
    height: '100%',
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  content: {
    padding: 12,
  },
});
