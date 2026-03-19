# Growth Orbit App — React Native (Expo)

## Setup

```bash
cd growth-orbit-app
npm install
npx expo start
```

## Run on device
- **Android**: Press `a` in terminal, or scan QR with Expo Go app
- **iOS**: Press `i` in terminal, or scan QR with Camera app
- **Web**: Press `w` in terminal

## Build APK (Android)
```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

## Build IPA (iOS)
```bash
eas build --platform ios
```

## Notes
- API key and playlist ID are in `src/config.js`
- Today's videos = videos added on the current date
- Hold the ring to reveal orbiting video titles
- Tap center score to expand full playlist
