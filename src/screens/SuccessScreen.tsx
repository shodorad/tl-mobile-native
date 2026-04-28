import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../types/navigation';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import AppButton from '../components/ui/AppButton';
import { useAuthStore } from '../store/authStore';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'Success'>;

export default function SuccessScreen() {
  const signIn = useAuthStore((s) => s.signIn);

  const checkScale = useSharedValue(0);
  const checkOpacity = useSharedValue(0);
  const titleOpacity = useSharedValue(0);
  const titleY = useSharedValue(16);
  const featuresOpacity = useSharedValue(0);
  const buttonOpacity = useSharedValue(0);

  useEffect(() => {
    checkScale.value = withDelay(100, withSpring(1, { damping: 8, stiffness: 100 }));
    checkOpacity.value = withDelay(100, withTiming(1, { duration: 300 }));
    titleOpacity.value = withDelay(500, withTiming(1, { duration: 400 }));
    titleY.value = withDelay(500, withSpring(0, { damping: 14 }));
    featuresOpacity.value = withDelay(800, withTiming(1, { duration: 400 }));
    buttonOpacity.value = withDelay(1100, withTiming(1, { duration: 400 }));
  }, []);

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
    opacity: checkOpacity.value,
  }));
  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleY.value }],
  }));
  const featuresStyle = useAnimatedStyle(() => ({ opacity: featuresOpacity.value }));
  const buttonStyle = useAnimatedStyle(() => ({ opacity: buttonOpacity.value }));

  const features = [
    { icon: '📍', label: 'Live GPS tracking active' },
    { icon: '🚗', label: 'Trip recording enabled' },
    { icon: '🔧', label: 'OBD diagnostics connected' },
    { icon: '🔔', label: 'Push notifications ready' },
  ];

  return (
    <Screen style={{ justifyContent: 'center', gap: 32 }}>
      {/* Check icon */}
      <View style={{ alignItems: 'center' }}>
        <Animated.View style={checkStyle}>
          <View style={{
            width: 88,
            height: 88,
            borderRadius: 44,
            backgroundColor: '#C8FF0020',
            borderWidth: 2,
            borderColor: '#C8FF00',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <AppText style={{ fontSize: 40 }}>✓</AppText>
          </View>
        </Animated.View>
      </View>

      {/* Title */}
      <Animated.View style={[titleStyle, { alignItems: 'center', gap: 8 }]}>
        <AppText size="heading" weight="bold" align="center">You're all set!</AppText>
        <AppText size="body" color="secondary" align="center">
          Your vehicle and OBD device are connected.{'\n'}Tracklynk is ready to go.
        </AppText>
      </Animated.View>

      {/* Feature list */}
      <Animated.View style={[featuresStyle, { gap: 10 }]}>
        {features.map((f) => (
          <View key={f.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <AppText style={{ fontSize: 18 }}>{f.icon}</AppText>
            <AppText size="body" color="secondary">{f.label}</AppText>
          </View>
        ))}
      </Animated.View>

      {/* CTA */}
      <Animated.View style={buttonStyle}>
        <AppButton label="Open Dashboard" onPress={() => signIn('user-1')} />
      </Animated.View>
    </Screen>
  );
}
