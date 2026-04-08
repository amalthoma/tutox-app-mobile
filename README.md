# TutoxApp — React Native / Expo TypeScript

A pixel-faithful implementation of the Tutox mobile app UI based on the provided Figma design.

## Screens Implemented

| Screen | File | Route |
|--------|------|-------|
| Sign In | `app/sign-in.tsx` | `/sign-in` |
| Select School | `app/select-school.tsx` | `/select-school` |
| Dashboard (Home) | `app/dashboard.tsx` | `/dashboard` |

---

## Tech Stack

- **Framework**: Expo SDK 52 (managed workflow)
- **Navigation**: Expo Router v4 (file-based routing)
- **Language**: TypeScript (strict mode)
- **Styling**: React Native `StyleSheet`
- **Icons**: Emoji-based (no extra icon library dependency)

---

## Prerequisites

Make sure you have the following installed:

```bash
# Node.js v18+ (check with)
node --version

# npm v9+ or yarn
npm --version

# Expo CLI (global)
npm install -g expo-cli

# EAS CLI (optional, for builds)
npm install -g eas-cli
```

---

## Setup & Installation

### 1. Clone / Extract the project

```bash
cd TutoxApp
```

### 2. Install dependencies

```bash
npm install
```

---

## Running the App

### Option A — Expo Go (Fastest — use your phone)

```bash
npx expo start
```

- Scan the **QR code** with:
  - **iOS**: Open Camera app → scan
  - **Android**: Open **Expo Go** app → scan
- The app hot-reloads on every file save.

### Option B — iOS Simulator (macOS only)

```bash
npx expo start --ios
```

> Requires Xcode and iOS Simulator installed.

### Option C — Android Emulator

```bash
npx expo start --android
```

> Requires Android Studio and an AVD (Android Virtual Device) running.

### Option D — Web (preview only)

```bash
npx expo start --web
```

---

## Project Structure

```
TutoxApp/
├── app/
│   ├── _layout.tsx          # Root layout (Stack navigator, StatusBar)
│   ├── index.tsx            # Entry — redirects to /sign-in
│   ├── sign-in.tsx          # 🔑 Sign In screen (OTP boxes, phone input)
│   ├── select-school.tsx    # 🏫 Select School screen (radio selection)
│   └── dashboard.tsx        # 🏠 Dashboard / Home screen
├── constants/
│   └── Colors.ts            # Design tokens from Figma (hex values)
├── app.json                 # Expo config
├── tsconfig.json            # TypeScript config
├── babel.config.js          # Babel config
└── package.json
```

---

## Design Tokens (from Figma)

| Token | Value | Usage |
|-------|-------|-------|
| `primary` | `#5B2EBA` | Buttons, active states, links |
| `background` | `#EEEAF6` | Screen background |
| `cardPurple` | `#3B1F8C` | Dark purple info cards |
| `cardYellow` | `#F5A623` | Yellow info cards |
| `textPrimary` | `#15172A` | Main text |
| `textSecondary` | `#6B7280` | Subtitles, labels |

---

## Screen Flow

```
Sign In → Select School → Dashboard
```

Navigation is handled by **Expo Router** using `router.push()`.

---

## Key Implementation Notes

### Sign In Screen
- **OTP boxes**: 6 individual `TextInput` fields with auto-focus on next/prev using `ref` array
- **Paste support**: Pastes auto-distribute across boxes
- **Secure entry**: Entered digits shown as dots (`secureTextEntry`)
- **Terms checkbox**: Togglable; disables sign-in when unchecked

### Select School Screen
- Radio button selection with visual feedback
- `Continue` button disabled when no school selected

### Dashboard Screen
- **Top bar** with red background and 4 quick-action icons
- **2×2 info cards grid** (alternating purple/yellow)
- **Weekly performance bar chart** (pure RN, no charting library)
- **Free courses** horizontal scroll
- **Now playing** mini player with progress bar
- **Bottom tab navigation** with active state highlighting

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `Metro bundler not starting` | Run `npx expo start --clear` |
| `Module not found` errors | Delete `node_modules` → `npm install` |
| Expo Go version mismatch | Update Expo Go app on your device |
| TypeScript errors | Run `npx tsc --noEmit` to check |

---

## Extending the Project

To add vector icons (Ionicons / MaterialIcons):

```bash
npx expo install @expo/vector-icons
```

Then replace emoji icons:
```tsx
import { Ionicons } from '@expo/vector-icons';
<Ionicons name="home" size={22} color={Colors.primary} />
```

---

## Build for Production

```bash
# Configure EAS
eas build:configure

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```
