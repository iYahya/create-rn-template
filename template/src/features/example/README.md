# Example feature

This folder is a **starter slice** for feature-first architecture in this template.

## Suggested layout

| Path | Purpose |
|------|---------|
| `screens/` | Route-level UI (connected to navigation) |
| `components/` | Feature-specific presentational pieces |
| `hooks/` | TanStack Query hooks, local composition |
| `store/` | Zustand slices when you need client state |
| `api/` | Fetch/mutation functions (call from hooks) |
| `types.ts` | Types and DTOs for this feature |

## Flow

1. **Home** tab loads `HomeScreen`, which lists placeholder data from `useExampleItems`.
2. Tapping a row opens **ExampleDetail** on the root stack (`RootNavigator`).
3. **Settings** tab shows auth user info, theme toggle, and logout (reuses `useAuthStore`).

Replace this feature with your domain (e.g. `orders`, `invoices`) and update:

- `src/shared/navigation/types.ts` — param lists
- `src/shared/navigation/RootNavigator.tsx` / `MainNavigator.tsx` — lazy imports and screens
- `src/shared/i18n/locales/*/example.json` — or add a new namespace in `i18n.config.ts`

See [docs/adding-features.md](../../docs/adding-features.md).
