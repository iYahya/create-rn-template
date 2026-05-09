# Your app

Expo + React Native app generated from the RN feature-first template. Rename this heading after `npm run template:setup`.

## Scripts

| Command | Description |
|--------|-------------|
| `npm start` | Expo dev server |
| `npm run android` / `npm run ios` | Run on device/simulator |
| `npm run lint` / `npm run type-check` | Quality gates |
| `npm test` | Jest |
| `npm run detox:build` / `npm run detox:test` | Detox (see `.detoxrc.js`) |
| `npm run maestro:test` | Maestro flows |

## Environment

Copy `.env.example` to `.env` and set `EXPO_PUBLIC_*` variables as needed. Optional native build vars: `IOS_APP_IDENTIFIER`, `ANDROID_PACKAGE_NAME`, `EAS_PROJECT_ID`.

## Docs

- [Architecture](docs/architecture.md)
- [Adding features](docs/adding-features.md)
- [Unit testing](docs/unit-testing.md)

## Release (Android / Play)

See `fastlane/WORKFLOW.md` and `.github/workflows/release.yml` for release automation and required secrets.
