# TodoApp (Expo + NativeWind + Convex)

## Setup

1. Ensure you're using Node.js 20 or newer. Convex's CLI depends on modern globals and will crash (e.g. with `Unexpected token '?'`) on older runtimes. If you're using `nvm`, run:
   ```bash
   nvm use
   ```
   Other version managers should be pointed at the version declared in `.nvmrc`.

1. Set the Convex URL exposed to the Expo app. Edit `.env` (and optionally `.env.local`) so `EXPO_PUBLIC_CONVEX_URL` matches the deployment you want the client to talk to.

2. Install dependencies you don't already have:
   ```bash
   pnpm  install
   ```

3. Start the app:
   ```bash
   pnpm expo start
   ```

## Deployment
- Build profiles live in `eas.json`. Use `eas build --profile production --platform android` (or `preview`) so the correct `EXPO_PUBLIC_CONVEX_URL` is baked into the bundle for Convex.

## Notes
- Tailwind is via NativeWind;
- Theme persists via AsyncStorage. Toggle in header.
- Reordering supported in "All" filter only.
