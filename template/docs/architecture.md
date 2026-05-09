# Architecture

## Stack

- **Expo** + **React Native** with **TypeScript** (strict)
- **React Navigation** (native stack + bottom tabs)
- **TanStack Query** for server state
- **Zustand** (+ Immer where used) for client state
- **i18next** for localization (`en` / `ar` included)
- **expo-secure-store** for auth secrets
- **Jest** + **MSW** for unit/integration tests; **Detox** / **Maestro** for E2E-style flows

## Directory layout

```text
src/
  features/        # Vertical slices (auth, your-domain, …)
  shared/          # Cross-cutting: theme, API client, UI kit, navigation, i18n
  __tests__/       # Global test setup, MSW, integration tests
```

## Providers

`App.tsx` wraps the tree with (outer → inner):

`ErrorBoundary` → `FontProvider` → `LocaleProvider` → `ThemeProvider` → `SafeAreaProvider` → `ToastProvider` → `QueryClientProvider` → `ThemedNavigationContainer` → `RootNavigator`.

## Navigation

- **Unauthenticated:** `Login` on the root stack.
- **Authenticated:** `MainTabs` (bottom tabs) plus stack screens such as `ExampleDetail`.

Types live in `src/shared/navigation/types.ts`.

## Theming

Theme override + system preference are handled in `src/shared/theme` (`ThemeProvider`, `useTheme`, `useThemeColors`, tokens).

## CI / release

- **GitHub Actions:** `.github/workflows/release.yml` (Android Play via Fastlane when commit message starts with `release:` or manual dispatch).
- **Fastlane:** `fastlane/`
- **EAS:** `eas.json` (profiles for internal/production-style builds)

After cloning the template, run `npm run template:setup` to rename app identifiers and slugs.
