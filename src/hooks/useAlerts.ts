import { useQuery } from '@tanstack/react-query';
import { Alert } from '../types/models';
import alertsMock from '../mock/alerts.json';

async function fetchAlerts(vehicleId?: string): Promise<Alert[]> {
  await new Promise((r) => setTimeout(r, 200));
  const alerts = alertsMock as Alert[];
  const sorted = vehicleId
    ? alerts.filter((a) => a.vehicleId === vehicleId)
    : alerts;
  return sorted.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function useAlerts(vehicleId?: string) {
  return useQuery({
    queryKey: ['alerts', vehicleId],
    queryFn: () => fetchAlerts(vehicleId),
    refetchInterval: 30_000,
  });
}
