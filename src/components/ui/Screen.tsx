import React from 'react';
import { ScrollView, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenProps {
  children: React.ReactNode;
  style?: ViewStyle;
  scrollable?: boolean;
  noPadding?: boolean;
}

export default function Screen({
  children,
  style,
  scrollable = false,
  noPadding = false,
}: ScreenProps) {
  const inner = scrollable ? (
    <ScrollView
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        { flexGrow: 1 },
        !noPadding && { paddingHorizontal: 16 },
        style,
      ]}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View
      style={[
        { flex: 1 },
        !noPadding && { paddingHorizontal: 16 },
        style,
      ]}
    >
      {children}
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0A0A0A' }}>
      {inner}
    </SafeAreaView>
  );
}
