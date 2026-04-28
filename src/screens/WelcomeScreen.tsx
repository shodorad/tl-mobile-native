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

type Props = NativeStackScreenProps<OnboardingStackParamList, 'Welcome'>;

export default function WelcomeScreen({ navigation }: Props) {
  const logoOpacity = useSharedValue(0);
  const logoY = useSharedValue(30);
  const taglineOpacity = useSharedValue(0);
  const buttonsOpacity = useSharedValue(0);
  const buttonsY = useSharedValue(20);
  const dotScale = useSharedValue(0);

  useEffect(() => {
    logoOpacity.value = withDelay(100, withTiming(1, { duration: 600 }));
    logoY.value = withDelay(100, withSpring(0, { damping: 14, stiffness: 80 }));
    dotScale.value = withDelay(400, withSpring(1, { damping: 10, stiffness: 120 }));
    taglineOpacity.value = withDelay(500, withTiming(1, { duration: 500 }));
    buttonsOpacity.value = withDelay(800, withTiming(1, { duration: 500 }));
    buttonsY.value = withDelay(800, withSpring(0, { damping: 14, stiffness: 80 }));
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ translateY: logoY.value }],
  }));

  const dotStyle = useAnimatedStyle(() => ({
    transform: [{ scale: dotScale.value }],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
  }));

  const buttonsStyle = useAnimatedStyle(() => ({
    opacity: buttonsOpacity.value,
    transform: [{ translateY: buttonsY.value }],
  }));

  return (
    <Screen style={{ justifyContent: 'space-between', paddingVertical: 64 }}>
      {/* Top spacer */}
      <View />

      {/* Logo area */}
      <View style={{ alignItems: 'center', gap: 12 }}>
        <Animated.View style={[{ flexDirection: 'row', alignItems: 'center', gap: 4 }, logoStyle]}>
          <AppText size="display" color="primary" weight="bold" style={{ letterSpacing: -0.5 }}>
            Trak
          </AppText>
          <Animated.View
            style={[
              dotStyle,
              {
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: '#C8FF00',
                marginBottom: 2,
              },
            ]}
          />
          <AppText size="display" color="lime" weight="bold" style={{ letterSpacing: -0.5 }}>
            lynk
          </AppText>
        </Animated.View>

        <Animated.View style={taglineStyle}>
          <AppText size="body" color="secondary" align="center">
            OBD-based GPS vehicle tracking
          </AppText>
        </Animated.View>

        {/* Feature pills */}
        <Animated.View style={[{ flexDirection: 'row', gap: 8, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center' }, taglineStyle]}>
          {['📍 Live tracking', '⚡ Trip history', '🔧 Diagnostics'].map((pill) => (
            <View
              key={pill}
              style={{
                backgroundColor: '#141414',
                borderRadius: 20,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderWidth: 1,
                borderColor: '#2A2A2A',
              }}
            >
              <AppText size="caption" color="secondary">{pill}</AppText>
            </View>
          ))}
        </Animated.View>
      </View>

      {/* Buttons */}
      <Animated.View style={[{ gap: 12 }, buttonsStyle]}>
        <AppButton label="Get Started" onPress={() => navigation.navigate('SignUp')} />
        <AppButton label="Sign In" variant="ghost" onPress={() => navigation.navigate('Auth')} />
      </Animated.View>
    </Screen>
  );
}
