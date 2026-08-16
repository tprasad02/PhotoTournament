# Photo Tournament

## Run locally

Requirements: Node.js, npm, and either Expo Go or a configured iOS/Android simulator.

```sh
npm install
cp .env.example .env.local
npm start
```

The Supabase values are optional for the current placeholder flow. If configured, use only the project URL and publishable/anon client key. Never place a service-role key in an `EXPO_PUBLIC_` variable.

Other commands:

```sh
npm run ios
npm run android
npm run web
npm run typecheck
npm run check
```

See [docs/architecture.md](docs/architecture.md) for the system layout and [docs/decisions.md](docs/decisions.md) for setup decisions and open questions.
