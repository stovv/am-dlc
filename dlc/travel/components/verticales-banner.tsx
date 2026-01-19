import {
  Image,
  type ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type VerticalesBannerProps = {
  icon: ImageSourcePropType;
  variant: 'two' | 'four'; // two - 1/2, four - 1/4
  title: string;
  subtitle: string;
  onPress?: () => void;
};
export const VerticalesBanner = ({
  icon,
  title,
  variant,
  subtitle,
  onPress,
}: VerticalesBannerProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, { width: variant === 'two' ? '48%' : 76 }]}
    >
      <View style={[styles.banner, { height: variant === 'two' ? 88 : 76 }]}>
        <Image
          source={icon}
          width={variant === 'two' ? 80 : 54}
          height={variant === 'two' ? 84 : 54}
          style={styles.image}
        />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  image: {
    objectFit: 'contain',
  },
  banner: {
    backgroundColor: '#F2F3F5',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: 500,
  },
  subtitle: {
    fontSize: 12,
    color: 'rgba(4,4,19,0.55)',
  },
});
