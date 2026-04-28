import { useQuery } from '@tanstack/react-query';
import { Vehicle } from '../types/models';
import vehiclesMock from '../mock/vehicles.json';

async function fetchVehicles(): Promise<Vehicle[]> {
  await new Promise((r) => setTimeout(r, 300));
  return vehiclesMock as Vehicle[];
}

export function useVehicles() {
  return useQuery({
    queryKey: ['vehicles'],
    queryFn: fetchVehicles,
    refetchInterval: 15_000,
  });
}
