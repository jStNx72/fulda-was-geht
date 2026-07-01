import { ReactNode, useRef } from 'react';
import {
  Animated,
  Pressable,
  PressableProps,
  StyleProp,
  ViewStyle,
} from 'react-native';

import { useUiTokens } from '@/lib/ui/useUiTokens';

type IconButtonProps = PressableProps & {
  children: ReactNode;
  selected?: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
};

export function IconButton({
  children,
  selected = false,
  size = 44,
  style,
  onPress,
  ...rest
}: IconButtonProps) {
  const { colors, radius, shadow } = useUiTokens();
  const scale = useRef(new Animated.Value(1)).current;

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        Animated.spring(scale, { toValue: 0.94, useNativeDriver: true, speed: 30, bounciness: 0 }).start();
      }}
      onPressOut={() => {
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 24, bounciness: 5 }).start();
      }}
      style={style}
      {...rest}>
      <Animated.View
        style={{
          width: size,
          height: size,
          borderRadius: radius.full,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: selected ? colors.tint : colors.surface,
          ...(selected ? {} : shadow('sm')),
          transform: [{ scale }],
        }}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
