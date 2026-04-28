import React from 'react';
import { Pressable, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import AppText from './AppText';

interface IconButtonProps {
  icon: string;
  onPress: () => void;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function IconButton({
  icon,
  onPress,
  size = 20,
  color = '#8A8A8A',
  style,
}: IconButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => { scale.value = withTiming(0.88, { duration: 80 }); }}
      onPressOut={() => { scale.value = withTiming(1, { duration: 120 }); }}
      style={[
        animatedStyle,
        {
          width: size + 16,
          height: size + 16,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
      hitSlop={8}
    >
      <AppText style={{ fontSize: size, color }}>{icon}</AppText>
    </AnimatedPressable>
  );
}
