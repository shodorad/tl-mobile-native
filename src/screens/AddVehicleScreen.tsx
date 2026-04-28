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

type Props = NativeStackScreenProps<OnboardingStackParamList, 'AddVehicle'>;

const currentYear = new Date().getFullYear();

const schema = z.object({
  year: z
    .string()
    .regex(/^\d{4}$/, 'Enter a 4-digit year')
    .refine((y) => {
      const n = parseInt(y, 10);
      return n >= 1990 && n <= currentYear + 1;
    }, `Year must be between 1990 and ${currentYear + 1}`),
  make: z.string().min(2, 'Enter the vehicle make (e.g. Toyota)'),
  model: z.string().min(1, 'Enter the vehicle model (e.g. Camry)'),
  licensePlate: z
    .string()
    .min(2, 'Enter a license plate')
    .max(10, 'License plate is too long')
    .transform((s) => s.toUpperCase()),
});

type FormData = z.infer<typeof schema>;

export default function AddVehicleScreen({ navigation }: Props) {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 400));
    navigation.navigate('VehicleDetails');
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
          <View style={{ gap: 6 }}>
            <AppText size="display" weight="bold">Add Vehicle</AppText>
            <AppText size="body" color="secondary">Enter your vehicle details</AppText>
          </View>

          <View style={{ gap: 16 }}>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ width: 90 }}>
                <Controller
                  control={control}
                  name="year"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <AppInput
                      label="Year"
                      placeholder="2022"
                      keyboardType="number-pad"
                      maxLength={4}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      error={errors.year?.message}
                    />
                  )}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Controller
                  control={control}
                  name="make"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <AppInput
                      label="Make"
                      placeholder="Toyota"
                      autoCapitalize="words"
                      onChangeText={onChange}
                      onBlur={onBlur}
                      value={value}
                      error={errors.make?.message}
                    />
                  )}
                />
              </View>
            </View>

            <Controller
              control={control}
              name="model"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label="Model"
                  placeholder="Camry"
                  autoCapitalize="words"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.model?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="licensePlate"
              render={({ field: { onChange, onBlur, value } }) => (
                <AppInput
                  label="License Plate"
                  placeholder="ABC 1234"
                  autoCapitalize="characters"
                  autoCorrect={false}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.licensePlate?.message}
                />
              )}
            />
          </View>

          <AppButton
            label="Continue"
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
          />
        </ScrollView>
      </Screen>
    </KeyboardAvoidingView>
  );
}
