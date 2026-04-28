import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TripsStackParamList } from '../types/navigation';
import { useTrips } from '../hooks/useTrips';
import { useVehicleStore } from '../store/vehicleStore';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import AppButton from '../components/ui/AppButton';
import TripCard from '../components/features/TripCard';
import { Trip } from '../types/models';

type Props = NativeStackScreenProps<TripsStackParamList, 'TripsList'>;

export default function TripsScreen({ navigation }: Props) {
  const selectedId = useVehicleStore((s) => s.selectedVehicleId);
  const { data: trips, isLoading, isError, refetch } = useTrips(selectedId);

  return (
    <Screen noPadding>
      <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 }}>
        <AppText size="heading" weight="bold">Trips</AppText>
      </View>

      {isLoading && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color="#C8FF00" />
        </View>
      )}

      {isError && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 }}>
          <AppText size="body" color="red" align="center">Failed to load trips</AppText>
          <AppButton label="Retry" variant="secondary" onPress={() => refetch()} fullWidth={false} />
        </View>
      )}

      {!isLoading && !isError && trips?.length === 0 && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 }}>
          <AppText size="body" color="secondary" align="center">
            No trips recorded yet.{'\n'}Drive somewhere to see your history.
          </AppText>
        </View>
      )}

      {trips && trips.length > 0 && (
        <FlashList
          data={trips}
          keyExtractor={(item: Trip) => item.id}
          estimatedItemSize={88}
          contentContainerStyle={{ padding: 16 }}
          onRefresh={() => refetch()}
          refreshing={isLoading}
          renderItem={({ item }: { item: Trip }) => (
            <TripCard
              trip={item}
              onPress={() => navigation.navigate('TripDetail', { tripId: item.id })}
            />
          )}
        />
      )}
    </Screen>
  );
}
