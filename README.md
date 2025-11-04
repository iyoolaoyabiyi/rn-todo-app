# TodoApp — Expo + Convex + NativeWind

Modern cross-platform todo manager built with Expo (React Native) and Convex for real-time persistence. The UI follows the provided Figma spec, supports light/dark themes, drag-and-drop reordering, and is responsive in both portrait and landscape orientations.

---

## Feature Highlights

- **Realtime data** — Todos sync instantly through Convex queries and mutations.
- **Full CRUD** — Create, inline edit, toggle completion, delete, and clear completed todos.
- **Drag-and-drop ordering** — Powered by `react-native-draggable-flatlist`, limited to the “All” filter to avoid conflicting list states.
- **Theme switcher** — NativeWind theme toggles persist to AsyncStorage and are restored on launch.
- **Responsive layout** — Auto-rotates with device orientation, keeps content centered with a 640px max width, and preserves scrollable space for long lists.
- **Accessible design** — Uses Safe Area handling, semantic touch targets, and high-contrast palettes provided by the Tailwind theme extension.

---

## Tech Stack

- **Runtime:** Expo SDK 54 (React Native 0.81, React 19)
- **UI:** NativeWind + Tailwind CSS, LinearGradient overlays, Safe Area Context
- **State / Data:** Convex realtime backend (`convex` CLI & functions), React Query hooks from `convex/react`
- **UX Enhancements:** `react-native-draggable-flatlist`, `react-native-gesture-handler`, `react-native-reanimated`
- **Storage:** AsyncStorage for persisted theme preference
- **Tooling:** TypeScript, pnpm, EAS build profiles (`eas.json`)

---

## Architecture Overview

### Client
- **Entry (`App.tsx` / `index.ts`):** Bootstraps font loading, theme restoration, SplashScreen control, and wraps the tree with `ConvexProvider`, `GestureHandlerRootView`, and `SafeAreaProvider`.
- **Layout (`components/Screen.tsx`):** Renders the gradient banner, caps max content width, and manages responsive padding/overlap logic on orientation changes.
- **Main UI (`components/MainScreen.tsx`):** Houses the todo input, list, and footer messaging in a vertical stack.
- **Todos**
  - `TodoInput.tsx`: Captures text input, submits via `api.todos.create`.
  - `TodoList.tsx`: Fetches todos with `useQuery`, filters client-side, and renders with `DraggableFlatList`, plus footer actions for filter chips and clearing completed items.
  - `TodoItem.tsx`: Inline editable `TextInput`, toggle, and delete controls backed by Convex mutations.

### Backend (Convex)
- **Schema (`convex/schema.ts`):** Single `todos` table with `text`, `completed`, and `order` fields and an index on `order`.
- **Functions (`convex/todos.ts`):**
  - `list`: Returns todos ordered by `order`.
  - `create`: Inserts new todos at the top of the active list.
  - `editText`, `toggle`, `remove`, `clearCompleted`: Standard mutations.
  - `reorder`: Accepts a list of IDs and normalizes `order` values during drag-and-drop.
- All Convex functions are generated to TypeScript-first client APIs in `convex/_generated/api.ts`.

---

## Project Structure

```
.
├── App.tsx                 # App root, providers, theme bootstrap
├── components/             # Presentation and feature components
│   ├── MainScreen.tsx
│   ├── Screen.tsx
│   ├── TodoInput.tsx
│   ├── TodoList.tsx
│   └── TodoItem.tsx
├── convex/                 # Convex backend schema & functions
│   ├── schema.ts
│   └── todos.ts
├── global.css              # Tailwind base imports for NativeWind
├── tailwind.config.js      # Design tokens & NativeWind preset
├── app.json                # Expo project configuration
├── eas.json                # EAS build profiles
└── package.json            # Scripts and dependencies
```

---

## Prerequisites

- Node.js **≥20** (Convex CLI relies on modern Node globals). Use the version pinned in `.nvmrc` if available:
  ```bash
  nvm use
  ```
- pnpm (recommended):
  ```bash
  corepack enable
  corepack prepare pnpm@latest --activate
  ```
- Expo CLI (installed automatically with project dependencies).
- Convex CLI (uses the local dependency via `npx convex`).

---

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `EXPO_PUBLIC_CONVEX_URL` | Convex deployment URL used by the Expo client. Required for both dev and production builds. | `https://<deployment>.convex.cloud` |

- Create `.env` (and optionally `.env.local`) at the project root:
  ```bash
  EXPO_PUBLIC_CONVEX_URL="https://your-team.convex.cloud"
  ```
- Expo automatically exposes `EXPO_PUBLIC_*` variables at runtime.

---

## Setup & Development

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Start Convex locally**
   ```bash
   npx convex dev
   ```
   - This spins up a local Convex instance, runs schema migrations, and watches your functions for hot reloads.
   - The command prints a local deployment URL — set `EXPO_PUBLIC_CONVEX_URL` to it when developing.

3. **Run the Expo app**
   ```bash
   pnpm expo start
   ```
   - Choose the desired platform (press `a` for Android emulator, `i` for iOS simulator, `w` for web).
   - Ensure the Convex dev server continues running in another terminal so mutations resolve.

4. **Optional platform shortcuts**
   ```bash
   pnpm android   # Expo run:android
   pnpm ios       # Expo run:ios
   pnpm web       # Expo web preview
   ```

---

## Building & Deployment

- **EAS Builds:** Profiles are defined in `eas.json`.
  ```bash
  eas build --profile preview --platform android
  eas build --profile production --platform ios
  ```
  - Supply the correct `EXPO_PUBLIC_CONVEX_URL` in your EAS environment (via EAS Secrets or profiles) so the bundled app points to the right backend.

- **Convex Production Deployment:**
  ```bash
  npx convex deploy
  ```
  - Update `EXPO_PUBLIC_CONVEX_URL` to the production deployment’s URL before generating a release build.

---

## Styling & Theming Notes

- NativeWind bridges Tailwind classes to React Native styles. The custom palette lives in `tailwind.config.js`.
- Global base styles are imported through `global.css`; ensure it’s referenced at the top of `App.tsx`.
- Theme switching relies on `useColorScheme` from NativeWind; the user preference is persisted using AsyncStorage (`theme` key).
- Layout responsiveness:
  - `Screen.tsx` measures viewport dimensions via `useWindowDimensions` to adjust banner overlap and padding.
  - Components use flexbox with `minHeight: 0` to ensure scroll areas behave correctly when nested.

---

## Data Flow

1. `TodoList.tsx` calls `useQuery(api.todos.list)` to receive live updates from Convex.
2. User interactions call mutations (`create`, `toggle`, `editText`, `remove`, `clearCompleted`, `reorder`).
3. Convex functions update the `todos` table while maintaining `order` semantics for drag-and-drop sorting.
4. The query invalidates and re-delivers updated data over a realtime subscription, refreshing the UI without manual state reconciliation.

---

## Testing & Quality

- There are currently no automated tests configured. Recommended additions:
  - Unit tests for Convex functions (using Convex testing utilities).
  - Component-level tests via React Native Testing Library.
  - End-to-end flows using Detox or Maestro.
- Prettier with the Tailwind plugin enforces class ordering automatically (configured through dependency, run `pnpm prettier --write` if desired).

---

## Troubleshooting

- **`Unexpected token '?'` or similar Node errors:** Ensure Node ≥20 is active (`node -v`).
- **Expo app cannot reach Convex:** Verify `EXPO_PUBLIC_CONVEX_URL` matches the running Convex deployment and that tunnels (for physical devices) are enabled via Expo DevTools.
- **Drag-and-drop not working:** Long-press on a todo to begin dragging; ensure `react-native-gesture-handler` is properly linked (Expo handles this automatically).
- **Theme not persisting:** Check AsyncStorage permissions and confirm `theme` key exists via React Native Debugger or `AsyncStorage.getItem`.

---

## Useful Commands

| Purpose | Command |
|---------|---------|
| Install deps | `pnpm install` |
| Run Convex locally | `npx convex dev` |
| Start Expo bundler | `pnpm expo start` |
| Android native run | `pnpm android` |
| iOS native run | `pnpm ios` |
| Web preview | `pnpm web` |
| Production Convex deploy | `npx convex deploy` |
| EAS build (Android preview) | `eas build --profile preview --platform android` |

