# Fastlane workflow: setup → Play Store / App Store

End-to-end order of operations for this repo (Gradle + `upload_to_play_store` on Android; Xcode + TestFlight / App Store on iOS).

The root [README](../README.md) links here for releases and CI. A quick index:

| Section | Topic |
|---------|--------|
| [§0](#0-prerequisites) | Prerequisites |
| [§1](#1-android-signing-upload-keystore) | Android keystore |
| [§2](#2-google-play-api-service-account-json) | Play service account JSON |
| [§3](#3-fastlane-environment-file) | `fastlane/.env` |
| [§4](#4-versioning-every-store-upload) | Versioning |
| [§5](#5-android-lanes-order-of-use) | Android lanes |
| [§6](#6-ios-lanes-after-ios-exists) | iOS lanes |
| [§7](#7-files-in-this-folder-reference) | Files in `fastlane/` |
| [§8](#8-troubleshooting-short) | Troubleshooting |
| [§9](#9-ci-github-actions-automated-release) | **GitHub Actions** |
| [§10](#10-checklist-copy-paste) | Checklist |

---

## 0. Prerequisites

- **Ruby** + **Bundler** (project uses `Gemfile` / `Gemfile.lock`).
- **Node.js** and dependencies: `npm install` at the repo root.
- **Android:** JDK, Android SDK, local `android/` project (Expo dev build / prebuild).
- **iOS:** macOS with Xcode; `ios/` generated (e.g. `npx expo prebuild -p ios`) before iOS lanes.

From the **repository root**:

```bash
bundle install
```

---

## 1. Android signing (upload keystore)

Release AABs must be signed with your **upload keystore** (not the Play service account JSON).

1. Run once (creates gitignored files):

   ```bash
   bash scripts/generate-release-keystore.sh
   ```

2. This creates:

   - `android/keystores/rntemplate-release.keystore`
   - `android/keystore.properties`

3. **Back up** the keystore and passwords securely. Losing them blocks updates signed with the same key.

4. Gradle is already wired so **`release`** uses `keystore.properties` when it exists (see `android/app/build.gradle`).

---

## 2. Google Play API (service account JSON)

The JSON is for the **Google Play Android Developer API** (Fastlane `upload_to_play_store`), **not** for app signing.

1. In **Google Play Console** (developer **account** level, not a single app screen):

   - Open **API access** (direct link often works:  
     `https://play.google.com/console/developers/api-access`), **or**  
     **Settings** → find **API access** / link Cloud project.

2. Link or create a **Google Cloud** project if prompted.

3. In **Google Cloud Console** for that project:

   - Enable **Google Play Android Developer API**  
     (`androidpublisher.googleapis.com`).  
   - **IAM & Admin** → **Service accounts** → create a service account (or use an existing one).
   - **Keys** → **Add key** → **JSON** → download the file.

4. In **Play Console** → **Users and permissions** → **Invite users**:

   - Add the service account **`client_email`** from the JSON (e.g. `something@PROJECT_ID.iam.gserviceaccount.com`).
   - Grant access to your app(s) with permissions that include **managing / releasing apps** (e.g. Admin for simplicity, or the closest role that includes releases).

5. Store the JSON **outside git** (or use CI secrets). This repo gitignores `android/play-upload.json` if you keep it there locally.

---

## 3. Fastlane environment file

1. Copy the template:

   ```bash
   cp fastlane/.env.default fastlane/.env
   ```

2. Edit **`fastlane/.env`** (never commit it):

   | Variable | Purpose |
   |----------|---------|
   | `PLAY_JSON_KEY_PATH` | Absolute path (recommended) or repo-relative path to the Play service account JSON. |
   | `ANDROID_PACKAGE_NAME` | Must match `applicationId` / Play app id (default `com.rntemplate.app`). |
   | `PLAY_TRACK` | Optional; `upload_release` defaults to `production` (`internal` / `alpha` / `beta` / `production`). |

3. Optional flags (see `.env.default`):

   - `ANDROID_AAB_PATH` — prebuilt AAB path (CI).
   - `FASTLANE_NO_AUTO_BUILD=true` — upload lanes **fail** if AAB missing (no auto `bundleRelease`).
   - `SKIP_ANDROID_KEYSTORE_CHECK=true` — only if you must build without `keystore.properties` (not for normal store uploads).

Fastlane loads **`fastlane/.env`** automatically via `Dotenv` in `Fastfile`.

---

## 4. Versioning (every store upload)

Before each new Play version:

- Bump **`versionCode`** (required) and optionally **`versionName`** in `android/app/build.gradle`.

iOS: bump version / build number in Xcode or project config as you prefer.

---

## 5. Android lanes (order of use)

All commands from **repo root** unless noted.

| Step | Command | What it does |
|------|---------|----------------|
| Tests only | `bundle exec fastlane android test` | `npm test -- --watch=false` |
| Build AAB only | `bundle exec fastlane android build_release` | `gradle bundleRelease` (requires keystore setup) |
| Upload internal | `bundle exec fastlane android upload_beta` | Uploads AAB to **internal** track; auto-builds AAB if missing (unless `FASTLANE_NO_AUTO_BUILD` / `ANDROID_AAB_PATH` rules apply). |
| Upload production | `bundle exec fastlane android upload_release` | Uploads to **`PLAY_TRACK`** (default `production`). |
| Test + build + internal | `bundle exec fastlane android beta` | `test` → `build_beta` → `upload_beta` |
| Test + build + production | `bundle exec fastlane android release` | `test` → `build_release` → `upload_release` |

**npm shortcuts** (same repo root):

- `npm run fastlane:android:beta`
- `npm run fastlane:android:release`
- `npm run fastlane:android:build`
- `npm run fastlane:android:upload`
- `npm run fastlane:android:upload:internal`

---

## 6. iOS lanes (after `ios/` exists)

1. Generate native project if needed: `npx expo prebuild -p ios`.

2. Set in **`fastlane/.env`**:

   - `IOS_XCODEPROJ` / `IOS_SCHEME` if defaults are wrong (`ios/RnTemplateApp.xcodeproj` / `RnTemplateApp`).
   - App Store Connect API: `ASC_API_KEY_ID`, `ASC_API_ISSUER_ID`, and either `ASC_API_KEY_PATH` **or** `ASC_API_PRIVATE_KEY`.

3. Typical commands:

   - `bundle exec fastlane ios beta` — TestFlight path  
   - `bundle exec fastlane ios release` — build + `upload_to_app_store`  
   - Upload-only: set `IOS_IPA_PATH` or run upload in the same run after `build_*`.

---

## 7. Files in this folder (reference)

| File | Role |
|------|------|
| `Fastfile` | Lanes: Gradle / `upload_to_play_store`, `build_app`, TestFlight, App Store. |
| `Appfile` | Default iOS bundle id + Android `package_name`. |
| `Supplyfile` | Defaults for Play uploads (e.g. skip listing metadata when only uploading AAB). |
| `.env.default` | Template for `fastlane/.env` (safe to commit). |
| `.env` | Your secrets (gitignored); create from `.env.default`. |

---

## 8. Troubleshooting (short)

| Symptom | Check |
|---------|--------|
| `PLAY_JSON_KEY_PATH` | Set in `fastlane/.env`; path must exist. |
| API not enabled | Enable **Google Play Android Developer API** on the **same** Cloud project as the JSON’s `project_id`. |
| `The caller does not have permission` | Add **`client_email`** to Play **Users and permissions** with release rights on the correct app. |
| `Cannot provide both apk(s) and aab` | Fixed in `Fastfile` with `skip_upload_apk: true` on Play uploads. |
| Draft app on Play | Usually OK for **internal** / testing tracks; production may need listing / policy steps completed. |
| `privacy policy` / `CAMERA` | If the AAB declares **sensitive permissions** (e.g. `CAMERA` from `expo-image-picker`), Play requires a **Privacy policy URL** under **App content** (or **Policy**) in Play Console. Adding the permission in the manifest does **not** remove that requirement. |
| `Only releases with status draft may be created on draft app` | The Play listing is still a **draft**. Uploads default to **`PLAY_RELEASE_STATUS=draft`** in `Fastfile`. After the app is no longer draft and you want to roll out, set **`PLAY_RELEASE_STATUS=completed`** in `fastlane/.env`. |

---

## 9. CI: GitHub Actions (automated release)

A push to `main` with a commit message starting with **`release:`** triggers the workflow at `.github/workflows/release.yml`.

### How to use

```bash
git commit -m "release: 1.1.0"
git push origin main
```

The workflow will:

1. Parse the version from the commit message (`1.1.0`).
2. Bump **`versionCode`** (+1) and set **`versionName`** in `android/app/build.gradle`.
3. Decode the **release keystore** and **Play service account JSON** from GitHub secrets.
4. Run **`fastlane android beta`** (test → build AAB → upload to Play **internal** track).
5. Commit the `versionCode` bump back to `main`.
6. Create a **git tag** (`v1.1.0`) and a **GitHub Release**.

### Required GitHub repository secrets

| Secret | Value |
|--------|-------|
| `PLAY_SERVICE_ACCOUNT_JSON` | Full contents of the Play service account JSON file. |
| `KEYSTORE_BASE64` | Base64-encoded release keystore: `base64 -i android/keystores/rntemplate-release.keystore` (macOS) or `base64 -w0 android/keystores/rntemplate-release.keystore` (Linux). |
| `KEYSTORE_PASSWORD` | Store password from `android/keystore.properties`. |
| `KEY_ALIAS` | Key alias (e.g. `rntemplateRelease`). |
| `KEY_PASSWORD` | Key password from `android/keystore.properties`. |

### Customization

- Change **`PLAY_TRACK`** in the workflow env to `production` / `beta` / `alpha` when ready.
- Change **`PLAY_RELEASE_STATUS`** from `draft` to `completed` once the Play listing is no longer draft.
- The workflow only runs on `main`; adjust `branches:` if needed.

### Why does the workflow show “Skipped”?

The job runs only when **one** of these is true:

1. **Manual:** GitHub → **Actions** → **Release to Play Store** → **Run workflow** → enter the version (e.g. `1.2.0`).
2. **Push to `main`:** The **tip commit** of that push has a message that **starts with** `release:` (e.g. `release: 1.2.0`).

It **does not** run for ordinary commits (`feat:`, `fix:`, `chore:`, …).  
If you **merge a PR** with the default merge message (`Merge pull request #…`), that tip commit does **not** start with `release:`, so the run is **skipped**. Fix by either:

- Squash-merging with title **`release: 1.2.0`**, or  
- Pushing a dedicated commit on `main` whose message is **`release: 1.2.0`**, or  
- Using **Run workflow** and typing the version.

---

## 10. Checklist (copy-paste)

- [ ] `bundle install`
- [ ] `npm install`
- [ ] `bash scripts/generate-release-keystore.sh` + backup keystore
- [ ] Play: API access + Cloud API enabled + service account JSON + user invited with release access
- [ ] `cp fastlane/.env.default fastlane/.env` + set `PLAY_JSON_KEY_PATH`
- [ ] Bump `versionCode` in `android/app/build.gradle`
- [ ] `npm run fastlane:android:upload:internal` or `npm run fastlane:android:release`
