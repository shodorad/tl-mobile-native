import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../types/navigation';
import WelcomeScreen from '../screens/WelcomeScreen';
import AuthScreen from '../screens/AuthScreen';
import SignUpScreen from '../screens/SignUpScreen';
import AddVehicleScreen from '../screens/AddVehicleScreen';
import VehicleDetailsScreen from '../screens/VehicleDetailsScreen';
import ScanDeviceScreen from '../screens/ScanDeviceScreen';
import DeviceSetupWizardScreen from '../screens/DeviceSetupWizardScreen';
import SuccessScreen from '../screens/SuccessScreen';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="AddVehicle" component={AddVehicleScreen} />
      <Stack.Screen name="VehicleDetails" component={VehicleDetailsScreen} />
      <Stack.Screen name="ScanDevice" component={ScanDeviceScreen} />
      <Stack.Screen name="DeviceSetupWizard" component={DeviceSetupWizardScreen} />
      <Stack.Screen name="Success" component={SuccessScreen} />
    </Stack.Navigator>
  );
}
