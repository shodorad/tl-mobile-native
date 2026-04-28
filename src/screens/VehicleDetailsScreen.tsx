import React from 'react';
import { View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../types/navigation';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import AppButton from '../components/ui/AppButton';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'VehicleDetails'>;

export default function VehicleDetailsScreen({ navigation }: Props) {
  return (
    <Screen style={{ justifyContent: 'center', gap: 24 }}>
      <AppText size="heading" weight="bold">Vehicle Details</AppText>
      <AppText size="body" color="secondary">Name + photo for your vehicle</AppText>
      <View style={{ gap: 12, marginTop: 16 }}>
        <AppButton label="Continue" onPress={() => navigation.navigate('ScanDevice')} />
        <AppButton label="Back" variant="ghost" onPress={() => navigation.goBack()} />
      </View>
    </Screen>
  );
}
