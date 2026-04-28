export interface Vehicle {
  id: string;
  name: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  status: 'moving' | 'parked' | 'idle' | 'offline';
  location: {
    lat: number;
    lng: number;
    address: string;
    updatedAt: string;
  };
  speed: number;
  batteryVoltage: number;
  fuelLevel: number | null;
  odometer: number;
}

export interface RoutePoint {
  lat: number;
  lng: number;
  speed: number;
  speedLimit: number;
  timestamp: string;
}

export interface Trip {
  id: string;
  vehicleId: string;
  startTime: string;
  endTime: string;
  startAddress: string;
  endAddress: string;
  distance: number;
  duration: number;
  maxSpeed: number;
  avgSpeed: number;
  idleTime: number;
  fuelUsed: number | null;
  mpg: number | null;
  safetyScore: number;
  hardBrakingCount: number;
  rapidAccelCount: number;
  route: RoutePoint[];
}

export interface DTCCode {
  code: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export interface OBDReading {
  vehicleId: string;
  timestamp: string;
  fuelLevel: number | null;
  batteryVoltage: number | null;
  engineRPM: number | null;
  coolantTemp: number | null;
  dtcCodes: DTCCode[];
  checkEngineLight: boolean;
}

export interface Alert {
  id: string;
  vehicleId: string;
  type:
    | 'speeding'
    | 'hard_braking'
    | 'rapid_accel'
    | 'geofence_entry'
    | 'geofence_exit'
    | 'engine_on'
    | 'engine_off'
    | 'check_engine'
    | 'tamper'
    | 'crash'
    | 'weather'
    | 'low_fuel'
    | 'maintenance';
  severity: 'info' | 'warning' | 'critical';
  message: string;
  timestamp: string;
  read: boolean;
  location?: { lat: number; lng: number };
}

export interface GeoZone {
  id: string;
  vehicleId: string;
  name: string;
  center: { lat: number; lng: number };
  radius: number;
  alertOnEntry: boolean;
  alertOnExit: boolean;
  active: boolean;
}

export interface MaintenanceItem {
  id: string;
  vehicleId: string;
  category:
    | 'oil'
    | 'tires'
    | 'wipers'
    | 'fluids'
    | 'registration'
    | 'emissions'
    | 'custom';
  label: string;
  dueMileage: number | null;
  dueDate: string | null;
  lastServiceMileage: number | null;
  lastServiceDate: string | null;
  status: 'ok' | 'due_soon' | 'overdue';
}
