import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { FlashList } from '@shopify/flash-list';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../types/navigation';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import AppButton from '../components/ui/AppButton';
import AppCard from '../components/ui/AppCard';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'ScanDevice'>;

type ScanState = 'idle' | 'scanning' | 'found' | 'connecting' | 'connected';

interface MockDevice {
  id: string;
  name: string;
  rssi: number;
}

const MOCK_DEVICES: MockDevice[] = [
  { id: 'obd-001', name: 'ELM327 OBD Adapter', rssi: -52 },
  { id: 'obd-002', name: 'VEEPEAK OBD2', rssi: -71 },
];

function PulseRing({ active }: { active: boolean }) {
  const scale1 = useSharedValue(1);
  const opacity1 = useSharedValue(0.6);
  const scale2 = useSharedValue(1);
  const opacity2 = useSharedValue(0.4);

  useEffect(() => {
    if (active) {
      scale1.value = withRepeat(withTiming(1.8, { duration: 1400, easing: Easing.out(Easing.ease) }), -1, false);
      opacity1.value = withRepeat(withTiming(0, { duration: 1400 }), -1, false);
      scale2.value = withRepeat(withSequence(
        withTiming(1, { duration: 0 }),
        withTiming(2.2, { duration: 1800, easing: Easing.out(Easing.ease) }),
      ), -1, false);
      opacity2.value = withRepeat(withSequence(
        withTiming(0.3, { duration: 0 }),
        withTiming(0, { duration: 1800 }),
      ), -1, false);
    } else {
      scale1.value = withTiming(1);
      opacity1.value = withTiming(0);
      scale2.value = withTiming(1);
      opacity2.value = withTiming(0);
    }
  }, [active]);

  const ring1Style = useAnimatedStyle(() => ({
    transform: [{ scale: scale1.value }],
    opacity: opacity1.value,
  }));
  const ring2Style = useAnimatedStyle(() => ({
    transform: [{ scale: scale2.value }],
    opacity: opacity2.value,
  }));

  return (
    <View style={{ width: 100, height: 100, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={[ring2Style, { position: 'absolute', width: 100, height: 100, borderRadius: 50, backgroundColor: '#C8FF0020' }]} />
      <Animated.View style={[ring1Style, { position: 'absolute', width: 80, height: 80, borderRadius: 40, backgroundColor: '#C8FF0030' }]} />
      <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: '#C8FF00', alignItems: 'center', justifyContent: 'center' }}>
        <AppText style={{ fontSize: 22 }}>📡</AppText>
      </View>
    </View>
  );
}

export default function ScanDeviceScreen({ navigation }: Props) {
  const [scanState, setScanState] = useState<ScanState>('idle');
  const [devices, setDevices] = useState<MockDevice[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<MockDevice | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => { timers.current.forEach(clearTimeout); };
  }, []);

  const startScan = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setScanState('scanning');
    setDevices([]);
    timers.current.push(setTimeout(() => setDevices([MOCK_DEVICES[0]]), 1200));
    timers.current.push(setTimeout(() => setDevices(MOCK_DEVICES), 2400));
    timers.current.push(setTimeout(() => setScanState('found'), 2500));
  };

  const connectDevice = (device: MockDevice) => {
    setSelectedDevice(device);
    setScanState('connecting');
    timers.current.push(setTimeout(() => setScanState('connected'), 1800));
  };

  const stateLabels: Record<ScanState, string> = {
    idle: 'Ready to scan',
    scanning: 'Scanning for OBD devices…',
    found: `Found ${devices.length} device${devices.length !== 1 ? 's' : ''}`,
    connecting: `Connecting to ${selectedDevice?.name}…`,
    connected: `Connected to ${selectedDevice?.name}`,
  };

  return (
    <Screen style={{ gap: 32 }}>
      <View style={{ gap: 6, marginTop: 16 }}>
        <AppText size="heading" weight="bold">Scan OBD Device</AppText>
        <AppText size="body" color="secondary">
          Plug your OBD-II dongle into your vehicle's port, then scan
        </AppText>
      </View>

      {/* Pulse animation */}
      <View style={{ alignItems: 'center', paddingVertical: 16 }}>
        <PulseRing active={scanState === 'scanning' || scanState === 'connecting'} />
        <AppText size="label" color={scanState === 'connected' ? 'green' : 'secondary'} align="center" style={{ marginTop: 16 }}>
          {stateLabels[scanState]}
        </AppText>
      </View>

      {/* Device list */}
      {devices.length > 0 && scanState !== 'connecting' && scanState !== 'connected' && (
        <View style={{ flex: 1 }}>
          <AppText size="label" color="secondary" style={{ marginBottom: 10 }}>NEARBY DEVICES</AppText>
          <FlashList
            data={devices}
            keyExtractor={(d) => d.id}
            estimatedItemSize={68}
            renderItem={({ item }) => (
              <AppCard style={{ marginBottom: 10 }} padding={14}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ gap: 3 }}>
                    <AppText size="label" weight="semibold">{item.name}</AppText>
                    <AppText size="caption" color="secondary">Signal: {item.rssi} dBm</AppText>
                  </View>
                  <AppButton
                    label="Connect"
                    variant="secondary"
                    onPress={() => connectDevice(item)}
                    fullWidth={false}
                    style={{ paddingHorizontal: 16, paddingVertical: 8 }}
                  />
                </View>
              </AppCard>
            )}
          />
        </View>
      )}

      {/* Connected success */}
      {scanState === 'connected' && (
        <AppCard elevated style={{ alignItems: 'center', gap: 8, padding: 20 }}>
          <AppText style={{ fontSize: 28 }}>✅</AppText>
          <AppText size="label" weight="semibold" color="green">Device Connected</AppText>
          <AppText size="caption" color="secondary" align="center">{selectedDevice?.name}</AppText>
        </AppCard>
      )}

      {/* Action button */}
      <View style={{ gap: 10 }}>
        {scanState === 'connected' ? (
          <AppButton label="Continue Setup" onPress={() => navigation.navigate('DeviceSetupWizard')} />
        ) : scanState === 'idle' || scanState === 'found' ? (
          <AppButton
            label={scanState === 'idle' ? 'Start Scanning' : 'Scan Again'}
            onPress={startScan}
          />
        ) : null}
        <AppButton label="Skip for now" variant="ghost" onPress={() => navigation.navigate('DeviceSetupWizard')} />
      </View>
    </Screen>
  );
}
