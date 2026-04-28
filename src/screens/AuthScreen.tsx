import React from 'react';
import { View, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../types/navigation';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';
import { useAuthStore } from '../store/authStore';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'Auth'>;

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type FormData = z.infer<typeof schema>;

export default function AuthScreen({ navigation }: Props) {
  const signIn = useAuthStore((s) => s.signIn);
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 600));
    signIn('user-1');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Screen>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', gap: 32 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={{ gap: 6 }}>
            <AppText size="display" weight="bold">Sign In</AppText>
            <AppText size="body" color="secondary">Welcome back to Tracklynk</AppText>
          </View>

          {/* Form */}
          <View style={{ gap: 16 }}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label="Email"
                  placeholder="you@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.email?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label="Password"
                  placeholder="••••••••"
                  secureTextEntry
                  autoCapitalize="none"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.password?.message}
                />
              )}
            />

            <AppText
              size="label"
              color="lime"
              align="right"
              onPress={() => {}}
              style={{ marginTop: -4 }}
            >
              Forgot password?
            </AppText>
          </View>

          {/* Actions */}
          <View style={{ gap: 12 }}>
            <AppButton
              label="Sign In"
              onPress={handleSubmit(onSubmit)}
              loading={isSubmitting}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 4 }}>
              <AppText size="body" color="secondary">Don't have an account?</AppText>
              <AppText
                size="body"
                color="lime"
                onPress={() => navigation.navigate('SignUp')}
              >
                Sign Up
              </AppText>
            </View>
          </View>
        </ScrollView>
      </Screen>
    </KeyboardAvoidingView>
  );
}
