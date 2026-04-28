import React, { useState } from 'react';
import { TextInput, View, ViewStyle, TextInputProps, Pressable } from 'react-native';
import AppText from './AppText';

interface AppInputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  style?: ViewStyle;
  rightElement?: React.ReactNode;
}

export default function AppInput({
  label,
  error,
  style,
  rightElement,
  secureTextEntry,
  ...props
}: AppInputProps) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(secureTextEntry ?? false);

  const borderColor = error ? '#E74C3C' : focused ? '#C8FF00' : '#2A2A2A';

  return (
    <View style={[{ gap: 6 }, style]}>
      {label && (
        <AppText size="label" color="secondary">
          {label}
        </AppText>
      )}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#141414',
          borderWidth: 1.5,
          borderColor,
          borderRadius: 12,
          paddingHorizontal: 14,
          paddingVertical: 12,
        }}
      >
        <TextInput
          {...props}
          secureTextEntry={hidden}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          style={{
            flex: 1,
            color: '#FFFFFF',
            fontSize: 15,
            fontWeight: '400',
            padding: 0,
          }}
          placeholderTextColor="#555555"
          selectionColor="#C8FF00"
          cursorColor="#C8FF00"
        />
        {secureTextEntry && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={8}>
            <AppText size="caption" color="secondary">
              {hidden ? 'Show' : 'Hide'}
            </AppText>
          </Pressable>
        )}
        {rightElement}
      </View>
      {error && (
        <AppText size="caption" color="red">
          {error}
        </AppText>
      )}
    </View>
  );
}
