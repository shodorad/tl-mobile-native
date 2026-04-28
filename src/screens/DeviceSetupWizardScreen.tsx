import React from 'react';
import { View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../types/navigation';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import AppButton from '../components/ui/AppButton';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'DeviceSetupWizard'>;

export default function DeviceSetupWizardScreen({ navigation }: Props) {
  return (
    <Screen style={{ justifyContent: 'center', gap: 24 }}>
      <AppText size="heading" weight="bold">Device Setup</AppText>
      <AppText size="body" color="secondary">Multi-step wizard — plug in OBD dongle, wait for connection</AppText>
      <View style={{ gap: 12, marginTop: 16 }}>
        <AppButton label="Complete Setup" onPress={() => navigation.navigate('Success')} />
        <AppButton label="Back" variant="ghost" onPress={() => navigation.goBack()} />
      </View>
    </Screen>
  );
}
