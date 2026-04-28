import React from 'react';
import { View } from 'react-native';
import AppText from './AppText';

interface StatRowProps {
  label: string;
  value: string | number;
  unit?: string;
  highlight?: boolean;
}

export default function StatRow({ label, value, unit, highlight = false }: StatRowProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
      }}
    >
      <AppText size="label" color="secondary">
        {label}
      </AppText>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 3 }}>
        <AppText size="label" weight="semibold" color={highlight ? 'lime' : 'primary'}>
          {String(value)}
        </AppText>
        {unit ? (
          <AppText size="caption" color="secondary">
            {unit}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}
