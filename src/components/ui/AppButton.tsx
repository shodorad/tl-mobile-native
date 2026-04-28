import React from 'react';
import { ActivityIndicator, Pressable, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import AppText from './AppText';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  fullWidth?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const variantStyles: Record<
  ButtonVariant,
  { bg: string; border: string | null; textColor: 'primary' | 'secondary' | 'muted' | 'lime' | 'red' }
> = {
  primary: { bg: '#C8FF00', border: null, textColor: 'muted' },
  secondary: { bg: 'transparent', border: '#C8FF00', textColor: 'lime' },
  ghost: { bg: 'transparent', border: null, textColor: 'secondary' },
  danger: { bg: '#E74C3C', border: null, textColor: 'primary' },
};

export default function AppButton({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  fullWidth = true,
}: AppButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const { bg, border, textColor } = variantStyles[variant];
  const isDisabled = disabled || loading;

  return (
    <AnimatedPressable
      onPress={isDisabled ? undefined : onPress}
      onPressIn={() => { scale.value = withTiming(0.97, { duration: 80 }); }}
      onPressOut={() => { scale.value = withTiming(1, { duration: 120 }); }}
      style={[
        animatedStyle,
        {
          backgroundColor: bg,
          borderWidth: border ? 1.5 : 0,
          borderColor: border ?? undefined,
          borderRadius: 12,
          paddingVertical: 14,
          paddingHorizontal: 24,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: isDisabled ? 0.5 : 1,
          width: fullWidth ? '100%' : undefined,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#0A0A0A' : '#C8FF00'}
        />
      ) : (
        <AppText
          size="label"
          weight="semibold"
          color={variant === 'primary' ? 'muted' : textColor}
          style={{ color: variant === 'primary' ? '#0A0A0A' : undefined }}
        >
          {label}
        </AppText>
      )}
    </AnimatedPressable>
  );
}
