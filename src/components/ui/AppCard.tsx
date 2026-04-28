import React from 'react';
import { View, ViewStyle } from 'react-native';

interface AppCardProps {
  children: React.ReactNode;
  padding?: number;
  style?: ViewStyle;
  elevated?: boolean;
}

export default function AppCard({
  children,
  padding = 16,
  style,
  elevated = false,
}: AppCardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: elevated ? '#1C1C1C' : '#141414',
          borderRadius: 12,
          padding,
          borderWidth: 1,
          borderColor: '#2A2A2A',
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
