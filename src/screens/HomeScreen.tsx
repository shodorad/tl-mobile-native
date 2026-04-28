import React, { useRef, useCallback, memo } from 'react';
import { View, ActivityIndicator, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useVehicles } from '../hooks/useVehicles';
import { useVehicleStore } from '../store/vehicleStore';
import { Vehicle } from '../types/models';
import AppText from '../components/ui/AppText';
import AppCard from '../components/ui/AppCard';
import StatusChip from '../components/ui/StatusChip';
import StatRow from '../components/ui/StatRow';
import Divider from '../components/ui/Divider';

const MAP_DARK_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#141414' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0A0A0A' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#8A8A8A' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1C1C1C' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#2A2A2A' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#242424' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0A0A14' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
];

const VehicleMarker = memo(function VehicleMarker({ vehicle }: { vehicle: Vehicle }) {
  const dotColor =
    vehicle.status === 'moving'
      ? '#2ECC71'
      : vehicle.status === 'idle'
      ? '#F5A623'
      : vehicle.status === 'offline'
      ? '#555555'
      : '#8A8A8A';

  return (
    <View style={{ alignItems: 'center' }}>
      <View
        style={{
          backgroundColor: '#141414',
          borderRadius: 10,
          paddingHorizontal: 8,
          paddingVertical: 5,
          borderWidth: 1.5,
          borderColor: vehicle.status === 'moving' ? '#C8FF00' : '#2A2A2A',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 5,
        }}
      >
        <View style={{ width: 7, height: 7, borderRadius: 3.5, backgroundColor: dotColor }} />
        <AppText size="micro" style={{ color: '#FFFFFF', fontSize: 9 }}>
          {vehicle.name.split(' ').slice(-1)[0].toUpperCase()}
        </AppText>
        {vehicle.status === 'moving' && (
          <AppText size="micro" style={{ color: '#C8FF00', fontSize: 9 }}>
            {vehicle.speed}mph
          </AppText>
        )}
      </View>
      <View
        style={{
          width: 0,
          height: 0,
          borderLeftWidth: 5,
          borderRightWidth: 5,
          borderTopWidth: 6,
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
          borderTopColor: vehicle.status === 'moving' ? '#C8FF00' : '#2A2A2A',
          marginTop: -1,
        }}
      />
    </View>
  );
});

export default function HomeScreen() {
  const { data: vehicles, isLoading, isError } = useVehicles();
  const selectedId = useVehicleStore((s) => s.selectedVehicleId);
  const setSelected = useVehicleStore((s) => s.setSelectedVehicle);
  const mapRef = useRef<MapView>(null);

  const vehicle = vehicles?.find((v) => v.id === selectedId) ?? vehicles?.[0];

  const handleSelectVehicle = useCallback((v: Vehicle) => {
    setSelected(v.id);
    mapRef.current?.animateToRegion(
      {
        latitude: v.location.lat,
        longitude: v.location.lng,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      },
      600,
    );
  }, [setSelected]);

  return (
    <View style={{ flex: 1, backgroundColor: '#0A0A0A' }}>
      {/* Map */}
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={{ flex: 1 }}
        customMapStyle={MAP_DARK_STYLE}
        showsTraffic={false}
        showsUserLocation={false}
        showsMyLocationButton={false}
        initialRegion={
          vehicle
            ? {
                latitude: vehicle.location.lat,
                longitude: vehicle.location.lng,
                latitudeDelta: 0.025,
                longitudeDelta: 0.025,
              }
            : {
                latitude: 37.7749,
                longitude: -122.4194,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
              }
        }
      >
        {vehicles?.map((v) => (
          <Marker
            key={v.id}
            coordinate={{ latitude: v.location.lat, longitude: v.location.lng }}
            onPress={() => handleSelectVehicle(v)}
            tracksViewChanges={false}
          >
            <VehicleMarker vehicle={v} />
          </Marker>
        ))}
      </MapView>

      {/* Vehicle switcher (top bar when multiple vehicles) */}
      {vehicles && vehicles.length > 1 && (
        <SafeAreaView
          edges={['top']}
          style={{ position: 'absolute', top: 0, left: 0, right: 0 }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 12, gap: 8 }}
          >
            {vehicles.map((v) => (
              <Pressable key={v.id} onPress={() => handleSelectVehicle(v)}>
                <View
                  style={{
                    backgroundColor: '#141414CC',
                    borderRadius: 20,
                    paddingHorizontal: 14,
                    paddingVertical: 7,
                    borderWidth: 1.5,
                    borderColor: v.id === selectedId ? '#C8FF00' : '#2A2A2A',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <View
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 3.5,
                      backgroundColor:
                        v.status === 'moving'
                          ? '#2ECC71'
                          : v.status === 'idle'
                          ? '#F5A623'
                          : '#8A8A8A',
                    }}
                  />
                  <AppText
                    size="label"
                    style={{ color: v.id === selectedId ? '#C8FF00' : '#FFFFFF' }}
                  >
                    {v.name}
                  </AppText>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </SafeAreaView>
      )}

      {/* Bottom vehicle info card */}
      <SafeAreaView edges={['bottom']} style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <View style={{ padding: 16, paddingTop: 0 }}>
          {isLoading && (
            <AppCard>
              <View style={{ alignItems: 'center', padding: 8 }}>
                <ActivityIndicator color="#C8FF00" />
              </View>
            </AppCard>
          )}

          {isError && (
            <AppCard>
              <AppText size="body" color="red">Failed to load vehicle data</AppText>
            </AppCard>
          )}

          {vehicle && (
            <AppCard elevated style={{ shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.3, shadowRadius: 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <View style={{ flex: 1, gap: 3 }}>
                  <AppText size="title" weight="bold">{vehicle.name}</AppText>
                  <AppText size="caption" color="secondary" numberOfLines={1}>
                    {vehicle.location.address}
                  </AppText>
                </View>
                <View style={{ marginLeft: 12, marginTop: 2 }}>
                  <StatusChip status={vehicle.status} />
                </View>
              </View>

              <Divider marginVertical={0} />

              <View style={{ marginTop: 4 }}>
                {vehicle.status === 'moving' && (
                  <>
                    <StatRow label="Speed" value={vehicle.speed} unit="mph" highlight />
                    <Divider />
                  </>
                )}
                <StatRow label="Battery" value={`${vehicle.batteryVoltage}V`} highlight={vehicle.batteryVoltage < 12.2} />
                {vehicle.fuelLevel !== null && (
                  <>
                    <Divider />
                    <StatRow label="Fuel" value={`${vehicle.fuelLevel}%`} />
                  </>
                )}
                <Divider />
                <StatRow label="Odometer" value={vehicle.odometer.toLocaleString()} unit="mi" />
              </View>

              <View style={{ marginTop: 8 }}>
                <AppText size="micro" color="muted">
                  Updated {new Date(vehicle.location.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </AppText>
              </View>
            </AppCard>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}
