# Adding a feature

## 1. Create the folder

Under `src/features/<feature-name>/`:

- `screens/` — screen components
- `components/` — feature UI
- `hooks/` — data hooks (often TanStack Query)
- `api/` — HTTP helpers
- `store/` — optional Zustand store
- `types.ts` — TypeScript types

Use the `example` feature as a reference.

## 2. Register navigation

1. Add route names and params to `RootStackParamList` / `MainTabParamList` in `src/shared/navigation/types.ts`.
2. Lazy-load screens in `RootNavigator.tsx` or `MainNavigator.tsx` (keep the `Suspense` + `AppLoading` pattern).

## 3. i18n

- Add JSON under `src/shared/i18n/locales/en/` and `ar/`.
- Register the namespace in `src/shared/i18n/config/i18n.config.ts`.
- Extend `Namespace` / `DefaultResources` in `src/shared/i18n/types/i18n.types.ts`.

## 4. Query keys

Add stable keys in `src/shared/constants/queryKeys.ts` for TanStack Query.

## 5. Tests

- Colocate `*.test.tsx` next to components/screens, or add integration tests under `src/__tests__/integration/`.
- Extend MSW handlers in `src/__tests__/mocks/handlers.ts` when you mock HTTP.

## 6. Barrel exports (optional)

Re-export public hooks/types from a small `index.ts` inside the feature if it improves imports.
