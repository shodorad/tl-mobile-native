import React from 'react';
import { View } from 'react-native';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';
import StatRow from '../components/ui/StatRow';
import Divider from '../components/ui/Divider';
import { useAuthStore } from '../store/authStore';

export default function SettingsScreen() {
  const signOut = useAuthStore((s) => s.signOut);

  return (
    <Screen scrollable>
      <AppText size="heading" weight="bold" style={{ marginBottom: 16, marginTop: 8 }}>Settings</AppText>

      <AppCard style={{ marginBottom: 12 }}>
        <AppText size="label" weight="semibold" color="secondary" style={{ marginBottom: 10 }}>ACCOUNT</AppText>
        <StatRow label="Name" value="Demo User" />
        <Divider />
        <StatRow label="Email" value="demo@traklynk.com" />
        <Divider />
        <StatRow label="Plan" value="Lite" highlight />
      </AppCard>

      <AppCard style={{ marginBottom: 12 }}>
        <AppText size="label" weight="semibold" color="secondary" style={{ marginBottom: 10 }}>NOTIFICATIONS</AppText>
        <StatRow label="Engine On/Off" value="Enabled" />
        <Divider />
        <StatRow label="Speeding Alerts" value="Enabled" />
        <Divider />
        <StatRow label="Hard Braking" value="Enabled" />
        <Divider />
        <StatRow label="Geofence Alerts" value="Enabled" />
      </AppCard>

      <AppCard style={{ marginBottom: 12 }}>
        <AppText size="label" weight="semibold" color="secondary" style={{ marginBottom: 10 }}>APP</AppText>
        <StatRow label="Version" value="1.0.0" />
        <Divider />
        <StatRow label="Theme" value="Dark" />
      </AppCard>

      <View style={{ marginTop: 8, marginBottom: 32 }}>
        <AppButton label="Sign Out" variant="danger" onPress={signOut} />
      </View>
    </Screen>
  );
}
