import React, { useRef, useState, useMemo } from 'react';
import { View, ScrollView, ActivityIndicator, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TripsStackParamList } from '../types/navigation';
import { useTrip } from '../hooks/useTrips';
import { buildPolylineSegments, formatDistance, formatDuration } from '../utils/speedBand';
import AppText from '../components/ui/AppText';
import AppCard from '../components/ui/AppCard';
import StatRow from '../components/ui/StatRow';
import Divider from '../components/ui/Divider';

type Props = NativeStackScreenProps<TripsStackParamList, 'TripDetail'>;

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

const SPEED_LEGEND = [
  { color: '#2ECC71', label: 'Under limit' },
  { color: '#F5A623', label: 'Near limit' },
  { color: '#E74C3C', label: 'Over limit' },
];

export default function TripDetailScreen({ route, navigation }: Props) {
  const { tripId } = route.params;
  const { data: trip, isLoading, isError } = useTrip(tripId);
  const mapRef = useRef<MapView>(null);
  const [mapReady, setMapReady] = useState(false);

  // Animated bottom sheet
  const sheetHeight = useSharedValue(280);
  const [expanded, setExpanded] = useState(false);
  const sheetStyle = useAnimatedStyle(() => ({
    height: sheetHeight.value,
  }));

  const toggleSheet = () => {
    setExpanded((prev) => {
      sheetHeight.value = withTiming(prev ? 280 : 480, { duration: 300 });
      return !prev;
    });
  };

  if (isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0A0A0A', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#C8FF00" />
      </SafeAreaView>
    );
  }

  if (isError || !trip) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0A0A0A', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <AppText size="body" color="red" align="center">Failed to load trip</AppText>
      </SafeAreaView>
    );
  }

  const segments = useMemo(() => buildPolylineSegments(trip.route), [trip.route]);
  const hasRoute = trip.route.length > 1;

  // Compute bounds to fit map to route
  const lats = trip.route.map((r) => r.lat);
  const lngs = trip.route.map((r) => r.lng);
  const minLat = lats.reduce((a, b) => Math.min(a, b), lats[0] ?? 0);
  const maxLat = lats.reduce((a, b) => Math.max(a, b), lats[0] ?? 0);
  const minLng = lngs.reduce((a, b) => Math.min(a, b), lngs[0] ?? 0);
  const maxLng = lngs.reduce((a, b) => Math.max(a, b), lngs[0] ?? 0);
  const padding = 0.008;

  const safetyColor =
    trip.safetyScore >= 90 ? '#2ECC71' : trip.safetyScore >= 75 ? '#F5A623' : '#E74C3C';

  const start = trip.route[0];
  const end = trip.route[trip.route.length - 1];

  return (
    <View style={{ flex: 1, backgroundColor: '#0A0A0A' }}>
      {/* Map fills screen */}
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={{ flex: 1 }}
        customMapStyle={MAP_DARK_STYLE}
        showsUserLocation={false}
        showsMyLocationButton={false}
        onMapReady={() => {
          setMapReady(true);
          if (hasRoute) {
            mapRef.current?.fitToCoordinates(
              trip.route.map((r) => ({ latitude: r.lat, longitude: r.lng })),
              { edgePadding: { top: 80, right: 24, bottom: 300, left: 24 }, animated: true },
            );
          }
        }}
        initialRegion={{
          latitude: (minLat + maxLat) / 2,
          longitude: (minLng + maxLng) / 2,
          latitudeDelta: maxLat - minLat + padding * 2,
          longitudeDelta: maxLng - minLng + padding * 2,
        }}
      >
        {/* Color-coded speed band polylines */}
        {mapReady && segments.map((seg, i) => (
          <Polyline
            key={i}
            coordinates={seg.coordinates}
            strokeColor={seg.color}
            strokeWidth={4}
            lineCap="round"
            lineJoin="round"
          />
        ))}

        {/* Start marker */}
        {start && (
          <Marker coordinate={{ latitude: start.lat, longitude: start.lng }} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false}>
            <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: '#2ECC71', borderWidth: 2, borderColor: '#0A0A0A' }} />
          </Marker>
        )}

        {/* End marker */}
        {end && (
          <Marker coordinate={{ latitude: end.lat, longitude: end.lng }} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false}>
            <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: '#C8FF00', borderWidth: 2, borderColor: '#0A0A0A' }} />
          </Marker>
        )}
      </MapView>

      {/* Back button + speed legend */}
      <SafeAreaView edges={['top']} style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 12 }}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={{
              backgroundColor: '#141414CC',
              borderRadius: 20,
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderWidth: 1,
              borderColor: '#2A2A2A',
            }}
          >
            <AppText size="label" color="primary">← Back</AppText>
          </Pressable>

          <View style={{
            backgroundColor: '#141414CC',
            borderRadius: 12,
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderWidth: 1,
            borderColor: '#2A2A2A',
            flexDirection: 'row',
            gap: 10,
          }}>
            {SPEED_LEGEND.map((l) => (
              <View key={l.color} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: l.color }} />
                <AppText size="micro" color="secondary">{l.label}</AppText>
              </View>
            ))}
          </View>
        </View>
      </SafeAreaView>

      {/* Bottom stats sheet */}
      <Animated.View
        style={[
          sheetStyle,
          {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: '#141414',
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            borderTopWidth: 1,
            borderColor: '#2A2A2A',
            overflow: 'hidden',
          },
        ]}
      >
        {/* Drag handle / header */}
        <Pressable onPress={toggleSheet}>
          <View style={{ alignItems: 'center', paddingTop: 10, paddingBottom: 6 }}>
            <View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: '#2A2A2A' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 12 }}>
            <View style={{ gap: 2 }}>
              <AppText size="caption" color="secondary">
                {new Date(trip.startTime).toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
              </AppText>
              <AppText size="title" weight="bold" numberOfLines={1}>
                {trip.endAddress.replace(/^.*— /, '')}
              </AppText>
            </View>
            <View style={{ alignItems: 'flex-end', gap: 2 }}>
              <AppText size="data" style={{ color: safetyColor }}>{trip.safetyScore}</AppText>
              <AppText size="micro" color="secondary">SAFETY SCORE</AppText>
            </View>
          </View>
        </Pressable>

        <Divider />

        <ScrollView
          contentContainerStyle={{ padding: 16, gap: 12 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Key stats row */}
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {[
              { label: 'Distance', value: formatDistance(trip.distance) },
              { label: 'Duration', value: formatDuration(trip.duration) },
              { label: 'Max Speed', value: `${trip.maxSpeed} mph` },
            ].map((s) => (
              <AppCard key={s.label} style={{ flex: 1 }} padding={12}>
                <AppText size="micro" color="secondary" align="center">{s.label}</AppText>
                <AppText size="label" weight="semibold" align="center" style={{ marginTop: 4 }}>{s.value}</AppText>
              </AppCard>
            ))}
          </View>

          {/* Events */}
          {(trip.hardBrakingCount > 0 || trip.rapidAccelCount > 0) && (
            <AppCard>
              <AppText size="label" weight="semibold" style={{ marginBottom: 8 }}>Driving Events</AppText>
              {trip.hardBrakingCount > 0 && (
                <StatRow label="Hard Braking" value={trip.hardBrakingCount} unit="events" highlight />
              )}
              {trip.rapidAccelCount > 0 && (
                <>
                  <Divider />
                  <StatRow label="Rapid Acceleration" value={trip.rapidAccelCount} unit="events" highlight />
                </>
              )}
            </AppCard>
          )}

          {/* Full stats */}
          <AppCard>
            <StatRow label="Avg Speed" value={`${trip.avgSpeed} mph`} />
            <Divider />
            <StatRow label="Idle Time" value={formatDuration(trip.idleTime)} />
            {trip.mpg !== null && (
              <>
                <Divider />
                <StatRow label="Fuel Economy" value={`${trip.mpg.toFixed(1)} MPG`} />
              </>
            )}
            {trip.fuelUsed !== null && (
              <>
                <Divider />
                <StatRow label="Fuel Used" value={`${trip.fuelUsed.toFixed(2)} gal`} />
              </>
            )}
          </AppCard>

          {/* Route */}
          <AppCard>
            <StatRow label="From" value={trip.startAddress.replace(/^.*— /, '')} />
            <Divider />
            <StatRow label="To" value={trip.endAddress.replace(/^.*— /, '')} />
            <Divider />
            <StatRow label="Started" value={new Date(trip.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} />
            <Divider />
            <StatRow label="Ended" value={new Date(trip.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} />
          </AppCard>
        </ScrollView>
      </Animated.View>
    </View>
  );
}
