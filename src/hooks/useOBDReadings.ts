import { useQuery } from '@tanstack/react-query';
import { OBDReading } from '../types/models';
import obdMock from '../mock/obdReadings.json';

async function fetchOBDReading(vehicleId: string): Promise<OBDReading | null> {
  await new Promise((r) => setTimeout(r, 300));
  const readings = obdMock as OBDReading[];
  return readings.find((r) => r.vehicleId === vehicleId) ?? null;
}

export function useOBDReading(vehicleId: string) {
  return useQuery({
    queryKey: ['obd', vehicleId],
    queryFn: () => fetchOBDReading(vehicleId),
    enabled: Boolean(vehicleId),
    refetchInterval: 30_000,
  });
}
