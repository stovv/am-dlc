import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, View } from 'react-native';

const { width, height } = Dimensions.get('window');

interface ConfettiPiece {
  id: number;
  animation: Animated.Value;
  startX: number;
  startY: number;
  endY: number;
  rotation: number;
  scale: number;
  delay: number;
  duration: number;
  color: string;
  swing: number;
}

const getRandomColor = (): string => {
  const colors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#FFA07A',
    '#98D8C8',
    '#F7DC6F',
    '#BB8FCE',
    '#85C1E9',
    '#F8C471',
    '#82E0AA',
    '#FF5252',
    '#26C6DA',
    '#AB47BC',
    '#66BB6A',
    '#FFCA28',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

export const Confetti = ({ onFinish }: { onFinish: () => void }) => {
  const confettiPieces = useRef<ConfettiPiece[]>(
    Array.from({ length: 30 }, (_, index) => ({
      id: index,
      animation: new Animated.Value(0),
      startX: Math.random() * width, // Случайная позиция по X
      startY: height + 50, // Начинаем ниже экрана
      endY: -100, // Заканчиваем выше экрана
      rotation: Math.random() * 360,
      scale: 0.6 + Math.random() * 0.8,
      delay: Math.random() * 200,
      duration: 1000 + Math.random() * 1000,
      color: getRandomColor(),
      swing: Math.random() * 200 - 100, // Случайное колебание
    })),
  );

  const startAnimation = (piece: ConfettiPiece): void => {
    const { animation, delay, duration } = piece;
    animation.setValue(0);

    Animated.timing(animation, {
      toValue: 1,
      duration,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        onFinish();
      }
    });
  };

  useEffect(() => {
    confettiPieces.current.forEach((piece) => {
      startAnimation(piece);
    });
  });

  const renderConfettiPiece = (piece: ConfettiPiece) => {
    const translateX = piece.animation.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [
        piece.startX,
        piece.startX + piece.swing,
        piece.startX + piece.swing * 0.5,
      ],
    });

    const translateY = piece.animation.interpolate({
      inputRange: [0, 1],
      outputRange: [piece.startY, piece.endY],
    });

    const rotate = piece.animation.interpolate({
      inputRange: [0, 1],
      outputRange: [`${piece.rotation}deg`, `${piece.rotation + 720}deg`],
    });

    const opacity = piece.animation.interpolate({
      inputRange: [0, 0.1, 0.8, 1],
      outputRange: [0, 1, 1, 0],
    });

    return (
      <Animated.View
        key={piece.id}
        style={[
          styles.confettiPiece,
          {
            backgroundColor: piece.color,
            transform: [
              { translateX },
              { translateY },
              { rotate },
              { scale: piece.scale },
            ],
            opacity,
          },
        ]}
      />
    );
  };

  return (
    <View style={styles.container} pointerEvents="none">
      {confettiPieces.current.map((piece) => renderConfettiPiece(piece))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    backgroundColor: 'transparent',
  },
  confettiPiece: {
    position: 'absolute',
    width: 12,
    height: 20,
    borderRadius: 3,
  },
});
