import React from 'react';
import { Text, TextStyle } from 'react-native';

type TextSize =
  | 'display'
  | 'heading'
  | 'title'
  | 'body'
  | 'label'
  | 'caption'
  | 'data'
  | 'micro';

type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';
type TextColor = 'primary' | 'secondary' | 'muted' | 'lime' | 'red' | 'amber' | 'green';
type OnPressHandler = () => void;
type TextAlign = 'left' | 'center' | 'right';

interface AppTextProps {
  children: React.ReactNode;
  size?: TextSize;
  weight?: TextWeight;
  color?: TextColor;
  align?: TextAlign;
  style?: TextStyle;
  numberOfLines?: number;
  onPress?: OnPressHandler;
}

const sizeStyles: Record<TextSize, TextStyle> = {
  display: { fontSize: 28, fontWeight: '700' },
  heading: { fontSize: 22, fontWeight: '700' },
  title: { fontSize: 18, fontWeight: '600' },
  body: { fontSize: 15, fontWeight: '400' },
  label: { fontSize: 13, fontWeight: '500' },
  caption: { fontSize: 11, fontWeight: '400' },
  data: { fontSize: 24, fontWeight: '700' },
  micro: { fontSize: 10, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
};

const weightOverrides: Record<TextWeight, TextStyle['fontWeight']> = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
};

const colorStyles: Record<TextColor, string> = {
  primary: '#FFFFFF',
  secondary: '#8A8A8A',
  muted: '#555555',
  lime: '#C8FF00',
  red: '#E74C3C',
  amber: '#F5A623',
  green: '#2ECC71',
};

export default function AppText({
  children,
  size = 'body',
  weight,
  color = 'primary',
  align = 'left',
  style,
  numberOfLines,
  onPress,
}: AppTextProps) {
  return (
    <Text
      numberOfLines={numberOfLines}
      onPress={onPress}
      style={[
        sizeStyles[size],
        { color: colorStyles[color], textAlign: align },
        weight ? { fontWeight: weightOverrides[weight] } : undefined,
        style,
      ]}
    >
      {children}
    </Text>
  );
}
