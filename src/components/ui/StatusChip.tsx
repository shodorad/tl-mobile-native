import React from 'react';
import { View } from 'react-native';
import AppText from './AppText';

type Status = 'moving' | 'parked' | 'idle' | 'alert' | 'offline';

interface StatusChipProps {
  status: Status;
}

const config: Record<Status, { bg: string; dot: string; label: string }> = {
  moving: { bg: '#2ECC7122', dot: '#2ECC71', label: 'MOVING' },
  parked: { bg: '#8A8A8A22', dot: '#8A8A8A', label: 'PARKED' },
  idle: { bg: '#F5A62322', dot: '#F5A623', label: 'IDLE' },
  alert: { bg: '#E74C3C22', dot: '#E74C3C', label: 'ALERT' },
  offline: { bg: '#55555522', dot: '#555555', label: 'OFFLINE' },
};

export default function StatusChip({ status }: StatusChipProps) {
  const { bg, dot, label } = config[status];

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: bg,
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 4,
        alignSelf: 'flex-start',
        gap: 5,
      }}
    >
      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: dot }} />
      <AppText size="micro" style={{ color: dot }}>
        {label}
      </AppText>
    </View>
  );
}
