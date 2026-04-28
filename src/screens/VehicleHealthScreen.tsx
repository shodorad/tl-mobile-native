import React from 'react';
import { View, ScrollView, ActivityIndicator } from 'react-native';
import Screen from '../components/ui/Screen';
import AppText from '../components/ui/AppText';
import AppCard from '../components/ui/AppCard';
import StatRow from '../components/ui/StatRow';
import Divider from '../components/ui/Divider';
import { useOBDReading } from '../hooks/useOBDReadings';
import { useVehicleStore } from '../store/vehicleStore';

const severityColor = { low: '#F5A623', medium: '#F5A623', high: '#E74C3C' } as const;

export default function VehicleHealthScreen() {
  const selectedId = useVehicleStore((s) => s.selectedVehicleId);
  const { data: obd, isLoading, isError } = useOBDReading(selectedId);

  return (
    <Screen noPadding>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <AppText size="heading" weight="bold" style={{ marginBottom: 4 }}>Vehicle Health</AppText>

        {isLoading && (
          <View style={{ paddingVertical: 48, alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#C8FF00" />
          </View>
        )}

        {isError && (
          <AppCard>
            <AppText size="body" color="red">Failed to load OBD data</AppText>
          </AppCard>
        )}

        {obd && (
          <>
            {/* Check engine banner */}
            {obd.checkEngineLight && (
              <View style={{
                backgroundColor: '#E74C3C22',
                borderWidth: 1,
                borderColor: '#E74C3C',
                borderRadius: 12,
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
              }}>
                <AppText style={{ fontSize: 20 }}>⚠️</AppText>
                <View style={{ flex: 1 }}>
                  <AppText size="label" weight="semibold" color="red">Check Engine Light Active</AppText>
                  <AppText size="caption" color="secondary">
                    {obd.dtcCodes.length} fault code{obd.dtcCodes.length !== 1 ? 's' : ''} detected
                  </AppText>
                </View>
              </View>
            )}

            {/* DTC codes */}
            {obd.dtcCodes.length > 0 && (
              <AppCard>
                <AppText size="label" weight="semibold" style={{ marginBottom: 12 }}>Fault Codes</AppText>
                {obd.dtcCodes.map((dtc, i) => (
                  <React.Fragment key={dtc.code}>
                    {i > 0 && <Divider marginVertical={10} />}
                    <View style={{ gap: 4 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <AppText size="label" weight="bold" style={{ color: severityColor[dtc.severity] }}>
                          {dtc.code}
                        </AppText>
                        <View style={{
                          backgroundColor: `${severityColor[dtc.severity]}22`,
                          borderRadius: 999,
                          paddingHorizontal: 8,
                          paddingVertical: 2,
                        }}>
                          <AppText size="micro" style={{ color: severityColor[dtc.severity] }}>
                            {dtc.severity.toUpperCase()}
                          </AppText>
                        </View>
                      </View>
                      <AppText size="caption" color="secondary">{dtc.description}</AppText>
                    </View>
                  </React.Fragment>
                ))}
              </AppCard>
            )}

            {/* Live readings */}
            <AppCard>
              <AppText size="label" weight="semibold" style={{ marginBottom: 8 }}>Live Readings</AppText>
              {obd.batteryVoltage !== null && (
                <>
                  <StatRow
                    label="Battery Voltage"
                    value={`${obd.batteryVoltage}V`}
                    highlight={obd.batteryVoltage < 12.0}
                  />
                  <Divider />
                </>
              )}
              {obd.fuelLevel !== null && (
                <>
                  <StatRow label="Fuel Level" value={`${obd.fuelLevel}%`} />
                  <Divider />
                </>
              )}
              {obd.engineRPM !== null && (
                <>
                  <StatRow label="Engine RPM" value={obd.engineRPM.toLocaleString()} />
                  <Divider />
                </>
              )}
              {obd.coolantTemp !== null && (
                <StatRow label="Coolant Temp" value={`${obd.coolantTemp}°C`} />
              )}
            </AppCard>

            {/* No issues state */}
            {!obd.checkEngineLight && obd.dtcCodes.length === 0 && (
              <AppCard>
                <View style={{ alignItems: 'center', padding: 8, gap: 8 }}>
                  <AppText style={{ fontSize: 32 }}>✅</AppText>
                  <AppText size="label" weight="semibold" color="green">All systems normal</AppText>
                  <AppText size="caption" color="secondary">No fault codes detected</AppText>
                </View>
              </AppCard>
            )}
          </>
        )}

        {!isLoading && !isError && !obd && (
          <AppCard>
            <AppText size="body" color="secondary" align="center">
              No OBD data available for this vehicle
            </AppText>
          </AppCard>
        )}
      </ScrollView>
    </Screen>
  );
}
