import { create } from 'zustand';

interface VehicleState {
  selectedVehicleId: string;
  setSelectedVehicle: (id: string) => void;
}

export const useVehicleStore = create<VehicleState>((set) => ({
  selectedVehicleId: 'v1',
  setSelectedVehicle: (id) => set({ selectedVehicleId: id }),
}));
