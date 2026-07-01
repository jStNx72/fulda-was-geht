# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ before writing any code.

## Cursor Cloud specific instructions

This is a single client-only Expo (SDK 54, React Native 0.81, expo-router) app "Fulda – Was geht?". There is no backend/database; event data is hardcoded mock data in `data/mock-events.ts`. Scripts live in `package.json`.

- No mobile emulator is available in the cloud VM, so test via the web target. Start the dev server with `npx expo start --web --port 8081` and open `http://localhost:8081` (Chrome). It serves the feed, event detail (`/event/[id]`), and map tabs.
- Lint: `npm run lint` (runs `expo lint`). Type-check: `npx tsc --noEmit`.
- On the web target, the initial bundle load briefly reflows/truncates left-aligned text before layout settles — this is a normal load animation, not an app error.
- The "Karte" (map) tab intentionally shows a "Kartenansicht folgt" placeholder with a location list; there is no real map view yet.
