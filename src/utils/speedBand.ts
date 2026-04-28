import { RoutePoint } from '../types/models';

export interface PolylineSegment {
  coordinates: { latitude: number; longitude: number }[];
  color: string;
}

export function getSpeedBandColor(speed: number, speedLimit: number): string {
  if (speed < speedLimit * 0.95) return '#2ECC71';
  if (speed <= speedLimit * 1.05) return '#F5A623';
  return '#E74C3C';
}

export function buildPolylineSegments(route: RoutePoint[]): PolylineSegment[] {
  if (route.length < 2) return [];

  const segments: PolylineSegment[] = [];

  for (let i = 0; i < route.length - 1; i++) {
    const current = route[i];
    const next = route[i + 1];
    const color = getSpeedBandColor(current.speed, current.speedLimit);

    segments.push({
      coordinates: [
        { latitude: current.lat, longitude: current.lng },
        { latitude: next.lat, longitude: next.lng },
      ],
      color,
    });
  }

  return segments;
}

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function formatDistance(miles: number): string {
  return `${miles.toFixed(1)} mi`;
}
