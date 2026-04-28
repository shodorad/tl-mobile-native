export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
};

export type OnboardingStackParamList = {
  Welcome: undefined;
  Auth: undefined;
  SignUp: undefined;
  AddVehicle: undefined;
  VehicleDetails: undefined;
  ScanDevice: undefined;
  DeviceSetupWizard: undefined;
  Success: undefined;
};

export type TabParamList = {
  Map: undefined;
  Trips: undefined;
  Health: undefined;
  Settings: undefined;
};

export type TripsStackParamList = {
  TripsList: undefined;
  TripDetail: { tripId: string };
};
