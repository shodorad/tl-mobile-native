import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { Trip } from '../../types/models';
import AppText from '../ui/AppText';
import AppCard from '../ui/AppCard';
import { formatDistance, formatDuration } from '../../utils/speedBand';

interface TripCardProps {
  trip: Trip;
  onPress: () => void;
}

const SafetyRing = memo(function SafetyRing({ score }: { score: number }) {
  const color = score >= 90 ? '#2ECC71' : score >= 75 ? '#F5A623' : '#E74C3C';
  return (
    <View
      style={{
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 3,
        borderColor: color,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <AppText size="caption" weight="bold" style={{ color }}>
        {score}
      </AppText>
    </View>
  );
});

const TripCard = memo(function TripCard({ trip, onPress }: TripCardProps) {
  const date = new Date(trip.startTime);
  const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateStr = date.toLocaleDateString([], { month: 'short', day: 'numeric' });

  return (
    <Pressable onPress={onPress} style={{ marginBottom: 10 }}>
      <AppCard>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1, gap: 4 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <AppText size="caption" color="secondary">{dateStr} · {timeStr}</AppText>
              <AppText size="caption" color="secondary">{formatDuration(trip.duration)}</AppText>
            </View>
            <AppText size="label" weight="semibold" numberOfLines={1}>
              {trip.startAddress.replace(/^.*— /, '')}
            </AppText>
            <AppText size="caption" color="secondary" numberOfLines={1}>
              → {trip.endAddress.replace(/^.*— /, '')}
            </AppText>
            <View style={{ flexDirection: 'row', gap: 16, marginTop: 4 }}>
              <AppText size="caption" color="secondary">
                {formatDistance(trip.distance)}
              </AppText>
              <AppText size="caption" color="secondary">
                Max {trip.maxSpeed} mph
              </AppText>
              {trip.mpg !== null && (
                <AppText size="caption" color="secondary">
                  {trip.mpg.toFixed(1)} MPG
                </AppText>
              )}
            </View>
          </View>
          <SafetyRing score={trip.safetyScore} />
        </View>
      </AppCard>
    </Pressable>
  );
});

export default TripCard;
