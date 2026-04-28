# Tracklynk Lite — Claude Session Instructions

> Read this at the start of every session before writing any code.
> These decisions are locked. Do not deviate without explicit instruction.

---

## Project Overview

Tracklynk Lite is a React Native mobile app for OBD-based GPS vehicle tracking.
Reference product: Bouncie (bouncie.com). Screenshots are in `/Boucie screenshots/`.
Web prototype (for structural reference only): `/onboarding-prototype/src/`

---

## Tech Stack — Locked

| Layer | Library |
|---|---|
| Framework | React Native + Expo (managed workflow) |
| Language | TypeScript — all files must be .tsx or .ts, no .js or .jsx |
| Navigation | React Navigation (stack + bottom tabs) |
| State (client) | Zustand |
| State (server) | React Query |
| Network | Axios |
| Forms | React Hook Form + Zod |
| Styling | NativeWind (Tailwind syntax) — never inline styles or StyleSheet unless NativeWind cannot handle it |
| Storage | AsyncStorage |
| Lists | FlashList — never FlatList |
| Animations | React Native Reanimated — never Framer Motion (web only) |
| Maps | react-native-maps with Google Maps provider |
| Location | expo-location |
| Bluetooth | react-native-ble-plx |
| Notifications | Expo Notifications |
| Testing | Jest + Testing Library |
| Delivery | EAS (Expo Application Services) |

---

## File Structure

```
/src
  /screens          — full screens (one file per screen)
  /components
    /ui             — base reusable primitives (AppText, AppButton, etc.)
    /features       — feature-specific components (TripCard, VehiclePin, etc.)
  /navigation       — React Navigation stack and tab definitions
  /store            — Zustand stores (one file per domain)
  /hooks            — React Query hooks and custom hooks
  /types            — TypeScript interfaces (models.ts is the source of truth)
  /mock             — mock JSON data for development
  /utils            — pure helper functions
/assets             — fonts, images, icons
```

---

## Naming Conventions

- Screens: PascalCase, suffix `Screen` — e.g. `HomeScreen.tsx`, `TripDetailScreen.tsx`
- Components: PascalCase, no suffix — e.g. `TripCard.tsx`, `StatusChip.tsx`
- Zustand stores: camelCase, suffix `Store` — e.g. `vehicleStore.ts`
- React Query hooks: camelCase, prefix `use` — e.g. `useTrips.ts`, `useVehicle.ts`
- Types/interfaces: PascalCase — e.g. `Trip`, `Vehicle`, `OBDReading`
- Mock files: camelCase — e.g. `trips.json`, `vehicles.json`

---

## Design Tokens

### Colors
```
Primary:        #C8FF00   (lime green — Tracklynk brand)
Primary Dark:   #A8D600
Background:     #0A0A0A   (near black)
Surface:        #141414   (card backgrounds)
Surface 2:      #1C1C1C   (elevated cards)
Border:         #2A2A2A
Text Primary:   #FFFFFF
Text Secondary: #8A8A8A
Text Muted:     #555555
Alert Red:      #E74C3C
Alert Amber:    #F5A623
Success Green:  #2ECC71
Speed Green:    #2ECC71   (under speed limit)
Speed Yellow:   #F5A623   (near speed limit)
Speed Red:      #E74C3C   (over speed limit)
```

### Typography Scale
```
Display:  28px, weight 700
Heading:  22px, weight 700
Title:    18px, weight 600
Body:     15px, weight 400
Label:    13px, weight 500
Caption:  11px, weight 400
Data:     24px, weight 700  (for speed, scores, stats)
Micro:    10px, weight 600, uppercase, letter-spacing 1px
```

### Spacing System (base unit: 4px)
```
xs:   4px
sm:   8px
md:   16px
lg:   24px
xl:   32px
2xl:  48px
3xl:  64px
```

### Border Radius
```
sm:   8px
md:   12px
lg:   16px
xl:   24px
pill: 999px
```

---

## Base Component Library

Always use these. Never reinvent them.

| Component | Purpose | Location |
|---|---|---|
| `AppText` | All text. Props: `size`, `weight`, `color`, `align` | `/src/components/ui/AppText.tsx` |
| `AppButton` | Variants: `primary`, `secondary`, `ghost`, `danger`. Props: `label`, `onPress`, `loading`, `disabled` | `/src/components/ui/AppButton.tsx` |
| `AppCard` | Surface container. Props: `padding`, `style` | `/src/components/ui/AppCard.tsx` |
| `Screen` | SafeAreaView wrapper with standard background and padding. Wrap every screen in this. | `/src/components/ui/Screen.tsx` |
| `StatusChip` | Pill badge. Variants: `moving`, `parked`, `idle`, `alert`. Props: `status` | `/src/components/ui/StatusChip.tsx` |
| `StatRow` | Label + value pair. Props: `label`, `value`, `unit`, `highlight` | `/src/components/ui/StatRow.tsx` |
| `Divider` | Horizontal rule using Border color | `/src/components/ui/Divider.tsx` |
| `IconButton` | Icon-only pressable. Props: `icon`, `onPress`, `size` | `/src/components/ui/IconButton.tsx` |

---

## Data Models (Source of Truth)

Location: `/src/types/models.ts`

```typescript
interface Vehicle {
  id: string
  name: string
  make: string
  model: string
  year: number
  licensePlate: string
  status: 'moving' | 'parked' | 'idle' | 'offline'
  location: {
    lat: number
    lng: number
    address: string
    updatedAt: string
  }
  speed: number
  batteryVoltage: number
  fuelLevel: number | null
  odometer: number
}

interface RoutePoint {
  lat: number
  lng: number
  speed: number
  speedLimit: number
  timestamp: string
}

interface Trip {
  id: string
  vehicleId: string
  startTime: string
  endTime: string
  startAddress: string
  endAddress: string
  distance: number          // miles
  duration: number          // seconds
  maxSpeed: number          // mph
  avgSpeed: number          // mph
  idleTime: number          // seconds
  fuelUsed: number | null   // gallons
  mpg: number | null
  safetyScore: number       // 0–100
  hardBrakingCount: number
  rapidAccelCount: number
  route: RoutePoint[]
}

interface OBDReading {
  vehicleId: string
  timestamp: string
  fuelLevel: number | null        // percentage 0–100
  batteryVoltage: number | null   // e.g. 12.6
  engineRPM: number | null
  coolantTemp: number | null
  dtcCodes: DTCCode[]
  checkEngineLight: boolean
}

interface DTCCode {
  code: string           // e.g. "P0420"
  description: string    // plain English
  severity: 'low' | 'medium' | 'high'
}

interface Alert {
  id: string
  vehicleId: string
  type:
    | 'speeding'
    | 'hard_braking'
    | 'rapid_accel'
    | 'geofence_entry'
    | 'geofence_exit'
    | 'engine_on'
    | 'engine_off'
    | 'check_engine'
    | 'tamper'
    | 'crash'
    | 'weather'
    | 'low_fuel'
    | 'maintenance'
  severity: 'info' | 'warning' | 'critical'
  message: string
  timestamp: string
  read: boolean
  location?: { lat: number; lng: number }
}

interface GeoZone {
  id: string
  vehicleId: string
  name: string
  center: { lat: number; lng: number }
  radius: number      // meters
  alertOnEntry: boolean
  alertOnExit: boolean
  active: boolean
}

interface MaintenanceItem {
  id: string
  vehicleId: string
  category: 'oil' | 'tires' | 'wipers' | 'fluids' | 'registration' | 'emissions' | 'custom'
  label: string
  dueMileage: number | null
  dueDate: string | null
  lastServiceMileage: number | null
  lastServiceDate: string | null
  status: 'ok' | 'due_soon' | 'overdue'
}
```

---

## Bottom Tab Navigation

Four tabs, in order:

1. **Map** (icon: map-pin) — HomeScreen, live vehicle location
2. **Trips** (icon: route) — TripsScreen + TripDetailScreen
3. **Health** (icon: activity) — VehicleHealthScreen, OBD diagnostics
4. **Settings** (icon: settings) — SettingsScreen

---

## Key Implementation Rules

### Maps
- Use `react-native-maps` with `PROVIDER_GOOGLE`
- Color-coded speed bands: break route into individual `Polyline` segments per `RoutePoint`, color determined by `speed / speedLimit` ratio:
  - Green `#2ECC71`: speed < speedLimit × 0.95
  - Yellow `#F5A623`: speed between speedLimit × 0.95 and speedLimit × 1.05
  - Red `#E74C3C`: speed > speedLimit × 1.05

### Animations
- Use `Reanimated.useAnimatedStyle` with `withTiming` / `withSpring`
- Never use `Animated` from React Native core
- Screen transitions handled by React Navigation — do not add extra wrappers

### Forms
- All forms use React Hook Form with Zod schema validation
- Show inline errors below each field — never as modal alerts
- Always wrap screens with text inputs in `KeyboardAvoidingView`

### Lists
- Always use FlashList, never FlatList
- Always provide `estimatedItemSize` prop

### Safe Areas
- Every screen must be wrapped in the `Screen` base component
- Never use `SafeAreaView` directly

### Mock Data
- During development, import from `/src/mock/`
- All mock data must match TypeScript interfaces exactly
- When real API is ready, swap React Query hooks only — UI components must not change

### Error States
- Every data-fetching screen must handle: loading, error, and empty states
- Use skeleton loaders for loading states (not spinners)

---

## Per-Session Brief Format

Use this every time:

```
Context: Building Tracklynk Lite — CLAUDE.md is in the project root, read it first.

Task: Build [screen or component name]
- [What it displays]
- [What interactions it supports]
- Data source: [mock file path / React Query hook / Zustand store]
- Use these base components: [list from /src/components/ui/]
- Visual reference: [Bouncie screenshot filename if applicable]

What broke last session:
- [Specific bugs to fix before adding new code]
```

---

## What NOT To Do

- Do not use React Native Paper — no Material Design
- Do not use `StyleSheet.create` — use NativeWind classes
- Do not use `FlatList` — use `FlashList`
- Do not use Framer Motion — use Reanimated
- Do not use inline styles unless NativeWind absolutely cannot handle it
- Do not invent new data shapes — use types from `/src/types/models.ts`
- Do not build a new base component if one already exists in `/src/components/ui/`
- Do not ask about colors — they are defined in Design Tokens above
- Do not create `.js` or `.jsx` files — TypeScript only

---
## Error Handling Philosophy: Fail Loud, Never Fake

Prefer a visible failure over a silent fallback.

- Never silently swallow errors to keep things "working."
  Surface the error. Don't substitute placeholder data.
- Fallbacks are acceptable only when disclosed. Show a
  banner, log a warning, annotate the output.
- Design for debuggability, not cosmetic stability.

Priority order:
1. Works correctly with real data
2. Falls back visibly — clearly signals degraded mode
3. Fails with a clear error message
4. Silently degrades to look "fine" — never do this
*Source of truth for all Claude sessions on this project.*
*Created: April 2026*
