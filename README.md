# Photo Tournament Setup

## 1. Install the requirements

Install:

- Node.js 22 LTS
- Git
- Expo Go on an iOS or Android device

Xcode with an iOS Simulator or Android Studio with an Android Virtual Device can be used instead of a physical device.

## 2. Download the repository

```sh
git clone <repository-url>
cd PhotoTournament
```

## 3. Install dependencies

```sh
npm ci
```

## 4. Create the local environment file

```sh
cp .env.example .env.local
```

Supabase is optional. The application runs without real Supabase values. Never place service-role keys, signing credentials, or other secrets in `.env.local`.

## 5. Start the application

```sh
npm start
```

Scan the QR code with Expo Go. The device and development computer should normally be on the same Wi-Fi network.

Other targets can be started with:

```sh
npm run ios
npm run android
npm run web
```

If Expo displays stale files or assets, restart with a clean cache:

```sh
npx expo start --clear
```

## 6. Validate the setup

```sh
npm run check
```

## 7. Add test photos

For repeated shots containing faces, use one of these sources:

1. Generate a set of fictional people in a consistent scene, with small changes in expression, focus, pose, or timing.
2. Download a licensed stock video containing a model from Pexels or Pixabay and extract several nearby frames.
3. Use licensed stock-photo sequences only when every image has compatible usage rights.

Avoid celebrities, screenshots from films or social media, visible trademarks, and images without clear usage rights. Keep the source URL and license information with downloaded test assets.

To extract four nearby images per second from a licensed video:

```sh
mkdir test-photos
ffmpeg -i input-video.mp4 -vf "fps=4" test-photos/frame-%03d.jpg
```

FFmpeg is optional and must be installed separately. Import the resulting images into the device’s photo library for native testing.

The Choose Photos screen currently uses demo state. The required Expo photo libraries are installed, but the system picker is not yet connected to the tournament flow.

## 8. Read the supporting documentation

Architecture, privacy, testing, design, and release information is available in the [`docs/`](docs/) directory.
