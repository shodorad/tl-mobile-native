import { useQuery } from '@tanstack/react-query';
import { Trip } from '../types/models';
import tripsMock from '../mock/trips.json';

async function fetchTrips(vehicleId?: string): Promise<Trip[]> {
  await new Promise((r) => setTimeout(r, 300));
  const trips = tripsMock as Trip[];
  return vehicleId ? trips.filter((t) => t.vehicleId === vehicleId) : trips;
}

export function useTrips(vehicleId?: string) {
  return useQuery({
    queryKey: ['trips', vehicleId],
    queryFn: () => fetchTrips(vehicleId),
  });
}

export function useTrip(tripId: string) {
  return useQuery({
    queryKey: ['trips', 'detail', tripId],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      const trip = (tripsMock as Trip[]).find((t) => t.id === tripId);
      if (!trip) throw new Error('Trip not found');
      return trip;
    },
  });
}
