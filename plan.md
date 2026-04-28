# Tracklynk Lite — Mobile App Build Plan

> Reference app: Bouncie (GPS OBD vehicle tracker)
> Stack: React Native + Expo + TypeScript
> Approach: Rebuild from web prototype. ~30% reuse, ~70% rebuild.

---

## Tech Stack

| Layer | Library |
|---|---|
| App framework | React Native + Expo (managed workflow) |
| Language | TypeScript |
| Navigation | React Navigation (stack + bottom tabs) |
| State — client/global | Zustand |
| State — server/cache | React Query |
| Network | Axios |
| Forms & validation | React Hook Form + Zod |
| UI system | NativeWind (Tailwind for RN) — NOT React Native Paper |
| Storage | AsyncStorage |
| Performance | FlashList + React Native Reanimated |
| Animations | Reanimated (replaces Framer Motion from prototype) |
| Maps | react-native-maps (Google Maps provider) |
| Location | expo-location |
| Bluetooth / OBD | react-native-ble-plx |
| Push notifications | Expo Notifications |
| Testing | Jest + Testing Library |
| Delivery | EAS (Expo Application Services) |

---

## Feature Priority Tiers

### Tier 1 — Core (Build first. App is unusable without these.)

**GPS & Location**
- Real-time vehicle location on map (15-second refresh)
- Live status chip: PARKED / MOVING with speed badge
- Current parked address (last engine-off location)
- Live map auto-refresh
- Real-time traffic overlay
- Multiple vehicle switcher (dropdown on map)

**Trips**
- Unlimited trip history (start time, end location, distance, duration, max speed)
- Route replay on map
- **Color-coded speed bands on route** — Green (under limit) / Yellow (near limit) / Red (over limit) vs posted speed limits. This is the signature feature. Budget extra time.
- Per-trip stats: hard braking count, acceleration events, idle time, MPG, safety grade

**Alerts**
- Engine on/off push notifications
- Speeding alerts (custom MPH + posted speed limit comparison)
- Hard braking & rapid acceleration alerts (3-level sensitivity: Light / Moderate / Excessive)
- Geofence entry/exit alerts (circular zones, per-zone toggle)
- SMS alerts

**OBD Diagnostics**
- DTC fault code reading (plain-English description)
- Check engine light alert (instant push on MIL detection)
- Fuel economy (MPG) per trip
- Battery health (voltage value + graph — not just Good/Bad like Bouncie)
- Fuel level display (compatible vehicles)

### Tier 2 — High Value (Build after Tier 1 is stable.)

- Driver Safety Score ring gauge (0–100, hero element on Driving Insights screen)
- Sensitivity sliders for braking/acceleration thresholds
- Idle time tracking per trip
- Curfew / operating hours alerts
- Tamper alert (OBD device unplugged)
- Unauthorized movement alert
- Accident / impact detection + auto-SMS to emergency contacts
- Severe weather alerts (NWS advisory near vehicle location)
- **Day View** — all trips for a selected day on one map canvas (Bouncie v4.15.x feature)
- Care Plan scheduler: oil, tires, wipers, fluids, registration, emissions + custom tasks
- Maintenance due reminders
- Roadside assistance (3 free claims/year)

### Tier 3 — Fleet (Build after core is solid and you have traction.)

- Multi-vehicle account (unlimited vehicles)
- Role-based access: Supervisor / Dispatcher / Team Member
- Vehicle grouping by region or team
- Fleet map dashboard
- CSV trip data export
- Driver assignment per vehicle
- Web portal (desktop)

### Tier 4 — Integrations (Post-launch.)

- Public REST API
- Webhooks
- Zapier
- IFTTT
- Amazon Alexa
- Google Assistant

---

## What We're Beating Bouncie On

These are known Bouncie weaknesses. Build these correctly from day one:

- **Battery voltage** — Bouncie shows binary Good/Bad. Show exact voltage + time-series graph.
- **Engine-off GPS pings** — Bouncie goes dark when engine is off. Hourly pings enable stolen vehicle recovery. Critical security gap to fill.
- **Push notification reliability** — Bouncie's notifications require periodic app resets. Prioritize delivery infrastructure.
- **Polygon geofencing** — Bouncie is circles only. Polygon zones are a real fleet advantage (V2).
- **Dark/light mode toggle** — Both Bouncie and Vyncs only follow system setting. Add an in-app toggle.

---

## Screens to Build

From the existing prototype (reuse structure, rebuild rendering):

| Screen | Status | Notes |
|---|---|---|
| Welcome | Rebuild | Framer Motion → Reanimated |
| Auth (Login) | Rebuild | Add TypeScript types, KeyboardAvoidingView |
| SignUp | Rebuild | React Hook Form + Zod validation |
| AddVehicle | Rebuild | |
| VehicleDetails | Rebuild | |
| ScanDevice | Rebuild + New logic | Add real BLE with react-native-ble-plx |
| DeviceSetupWizard | Rebuild | |
| Success | Rebuild | |
| Home (Map) | New build | Full-screen react-native-maps, vehicle pin, status card |
| Trips List | Rebuild | FlashList for performance |
| Trip Detail | New build | Route replay + color speed bands (most complex screen) |
| Driving Insights | New build | Safety score ring gauge, event breakdown |
| Geofences | New build | Circular zone creator on map |
| Alerts / Notifications | New build | |
| Care Plan / Maintenance | New build | |
| Vehicle Health | New build | DTC codes, battery graph, fuel level |
| Choose Plan | Rebuild | |
| Settings | Rebuild | |

---

## Known Conversion Risks

| Risk | Severity | Notes |
|---|---|---|
| Framer Motion → Reanimated | Medium | Every animation needs rewriting. Test on real device — web-smooth ≠ native-smooth |
| HTML → RN components | Low | Tedious but Claude handles well. Every missed `div` is a crash. |
| Tailwind → NativeWind | Low-Medium | Some CSS properties don't exist in RN. Verify every layout. |
| Google Maps web API → react-native-maps | High | Complete rebuild. Nothing transfers. |
| Color-coded speed bands | High | No native multicolor polyline support. Must render as many short segments. Can get slow on long trips. |
| BLE / OBD Bluetooth | High | Not in prototype at all. Needs real hardware to debug. Dongle-specific UUIDs required. |
| Safe areas + keyboard | Low | Every screen needs SafeAreaView. Every form needs KeyboardAvoidingView. |
| Car3D component | Medium | If using Three.js/WebGL, needs expo-gl or replace with Lottie/static image. |
| JSX → TypeScript | Low | Claude handles well but define data models before building screens. |
| Push notification infrastructure | Medium | Requires APNs/FCM certs + backend. Not purely frontend work. |

---

## Effort Estimation (Building with Claude)

One session = focused Claude conversation producing reviewed, device-tested code.

| Work | Sessions |
|---|---|
| Project setup (Expo + TS + Navigation + NativeWind + EAS) | 1 |
| CLAUDE.md + design tokens + TypeScript data models | 1 |
| Base component library (AppText, AppButton, AppCard, Screen, StatusChip, StatRow) | 2 |
| Mock data folder | 1 |
| Onboarding screens (Welcome, Auth, SignUp) | 1 |
| Vehicle setup screens (AddVehicle, VehicleDetails, DeviceSetup, Success) | 2 |
| BLE OBD scanning (ScanDevice with real Bluetooth) | 4 |
| Home map screen (live location, vehicle pin, status card) | 2 |
| Trip history list | 1 |
| Trip detail + color speed bands | 4 |
| Driving Insights screen (safety score ring) | 2 |
| Vehicle Health screen (DTC, battery graph, fuel) | 2 |
| Geofence creator screen | 2 |
| Alerts & notification infrastructure | 3 |
| Care Plan / Maintenance scheduler | 2 |
| Settings screen | 1 |
| Device testing, bug fixing, safe areas, keyboard issues | 4 |
| **Total** | **~35 sessions** |

---

## Pre-Build Checklist

Complete all of these before the first real build session:

- [ ] Initialize Expo project: `npx create-expo-app tracklynk-lite --template expo-template-blank-typescript`
- [ ] Install and configure: NativeWind, React Navigation, Zustand, React Query, react-native-maps
- [ ] Verify app boots on physical phone via Expo Go
- [ ] Write `CLAUDE.md` with: color palette (hex values), typography scale, spacing system, component naming conventions, file structure
- [ ] Define TypeScript interfaces: `Vehicle`, `Trip`, `OBDReading`, `Alert`, `MaintenanceItem`, `GeoZone`
- [ ] Create `/mock` folder with realistic JSON data (real coordinates, real trip durations)
- [ ] Get Bouncie screenshots into workspace as visual reference
- [ ] Obtain OBD dongle hardware + document: BLE service UUID, characteristic UUIDs, OBD-II PIDs being used
- [ ] Get API spec or endpoint list from backend team (or define it)
- [ ] Set up EAS account and configure eas.json
- [ ] Make decision on Car3D component (keep with expo-gl / replace with Lottie / static image)

---

## Per-Session Claude Brief Template

Use this structure every time to get consistent output:

```
Context:
- Building Tracklynk Lite (React Native + Expo + TypeScript)
- CLAUDE.md is in the project root — follow all conventions there
- Data models are in /src/types/models.ts
- Base components are in /src/components/ui/

Task:
- Build [specific screen name]
- It should [exact description of what it shows and does]
- Data comes from [mock file / React Query hook / Zustand store]
- Use [specific components from base library]
- Reference: [Bouncie screenshot filename if relevant]

What broke last session:
- [List anything that needs fixing before adding new code]
```

---

## Testing Strategy

| Method | When to use |
|---|---|
| Expo Go | Daily development. Everything except Bluetooth. |
| iOS Simulator / Android Emulator | UI and navigation only. No GPS or BLE. |
| Development Build (EAS) | Required once BLE work starts. Real device, full native access. |
| TestFlight / Play Internal Track | Pre-launch testing with real users outside the team. |

---

## Web App Decision

**Not needed for V1.** Build when:
- You have fleet operators as active users who need multi-vehicle large-format map
- Mobile is stable and you have traction

When you do build it: don't build a separate web app. Build a responsive web wrapper around the same data layer. The map + trips + health data is the same — it's just a layout problem.

---

*Last updated: April 2026*
*Based on competitive analysis of Bouncie vs Vyncs — research compiled March 2026*
