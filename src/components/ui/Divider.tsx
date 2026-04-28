import React from 'react';
import { View } from 'react-native';

interface DividerProps {
  marginVertical?: number;
}

export default function Divider({ marginVertical = 0 }: DividerProps) {
  return (
    <View
      style={{
        height: 1,
        backgroundColor: '#2A2A2A',
        marginVertical,
      }}
    />
  );
}
