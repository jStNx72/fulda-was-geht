import { ReactNode, useRef } from 'react';
import {
  Animated,
  Pressable,
  PressableProps,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native';

import { useUiTokens } from '@/lib/ui/useUiTokens';

type CardProps = PressableProps & {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  elevated?: boolean;
};

export function Card({ children, style, contentStyle, elevated = true, onPress, ...rest }: CardProps) {
  const { colors, radius, shadow } = useUiTokens();
  const scale = useRef(new Animated.Value(1)).current;

  function handlePressIn() {
    Animated.spring(scale, {
      toValue: 0.985,
      useNativeDriver: true,
      speed: 28,
      bounciness: 0,
    }).start();
  }

  function handlePressOut() {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 24,
      bounciness: 4,
    }).start();
  }

  const cardStyle: ViewStyle = {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    ...(elevated ? shadow('md') : {}),
  };

  const content = (
    <Animated.View style={[cardStyle, contentStyle, { transform: [{ scale }] }]}>
      {children}
    </Animated.View>
  );

  if (!onPress) {
    return <View style={style}>{content}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={style}
      {...rest}>
      {content}
    </Pressable>
  );
}
