# RN feature template (Expo)

Reusable **GitHub template** for Expo + React Native apps: feature-first `src/features`, shared design system, auth example, TanStack Query, Zustand, i18n (en/ar), Jest + MSW, Detox, Maestro, Fastlane, and a Play Store release workflow.

## Use via npm

```bash
npx create-rn-template my-app
cd my-app
npm start
```

Maintainers: sync the bundled template then publish — see [create-rn-template/README.md](create-rn-template/README.md).

## Push this repo to GitHub

1. **Do not commit secrets** — `.env`, keystores, `fastlane/.env`, and **npm tokens** (keep auth in `~/.npmrc` or `npm login` only). This repo’s `.npmrc` only sets `legacy-peer-deps`; revoke any token you ever pasted into a tracked file.  
   **Review `git status`** — do not commit `android/keystores/`, `*.keystore`, or `play-upload.json`.

2. **Keep npm and GitHub in sync:** after you change the app, run `npm run sync:template` so `create-rn-template/template/` matches what you publish on npm, then commit that folder with the rest of your changes.

3. **Create the remote** (empty repo, no README/license if you already have them locally):

   **GitHub CLI** (`gh auth login` once):

   ```bash
   gh repo create YOUR_ORG/rn-template --private --source=. --remote=origin --push
   ```

   Or create an empty repo in the browser, then:

   ```bash
   git remote add origin https://github.com/YOUR_ORG/rn-template.git
   git branch -M main
   git push -u origin main
   ```

4. **Point npm metadata at this repo:** in `create-rn-template/package.json`, set `repository`, `bugs`, and `homepage` to your real GitHub URLs.

5. **Optional — “Use this template” on GitHub:** repo **Settings → General → Template repository**.

## Use this template

1. On GitHub: **Use this template** → create a new repository.
2. Clone your new repo.
3. Install and personalize:

```bash
npm install
npm run template:setup
```

The setup wizard renames display name, slug, bundle / application IDs, iOS product folder, Android package paths, secure-storage key prefixes, and keystore naming. It can remove the template-only scripts when finished.

4. Replace branding assets under `assets/images/` as needed.
5. **iOS:** from `ios/`, run `pod install` if you use CocoaPods (generates the workspace for some workflows).

## What’s inside

- **Features:** `auth` (login + secure storage) and `example` (home list + settings + stack detail) — replace `example` with your product domain.
- **Shared:** `src/shared` — API client, UI primitives, theme, navigation, i18n, responsive helpers.
- **Tests:** Jest config in `jest.config.ts`; E2E under `e2e/` and `.maestro/`.
- **Release:** `fastlane/`, `eas.json`, `.github/workflows/release.yml`.

## Docs

- [Architecture](docs/architecture.md)
- [Adding features](docs/adding-features.md)
- [Unit testing](docs/unit-testing.md)
- [Fastlane workflow](fastlane/WORKFLOW.md)

## Default app identifiers (before setup)

These are neutral template values; change them with `npm run template:setup`:

- **Slug / package name:** `rn-template`
- **Display name:** RN Template
- **Bundle / application ID:** `com.rntemplate.app`
- **iOS Xcode product:** `RnTemplateApp`

## License

Use under your organization’s license for generated apps.
