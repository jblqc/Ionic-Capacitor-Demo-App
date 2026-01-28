# Ionic + Capacitor Learning Demo App

This is a small **learning/demo app** built with **Ionic React + Capacitor** to practice common mobile patterns and Capacitor plugins (camera, storage, filesystem, haptics).

## Features / Demos

* **Users List UI**

  * Fetches sample users from RandomUser API
  * Search + Pull-to-refresh
  * Skeleton loaders
  * Clear list with confirm alert + toast

* **Intro / Onboarding (sample)**

  * Shows an intro flow and saves a flag so it won’t show again

* **Capacitor Plugin Demos**

  * **Camera**: capture a photo and preview it
  * **Preferences**: save small key/value data (e.g., `intro-seen`, last saved values)
  * **Filesystem**: save and load a simple text note (`note.txt`) using `Directory.Data`
  * **Haptics**: add native touch feedback on actions (works best on real device)

## Tech Stack

* Ionic React
* Capacitor
* Vite (bundler/dev server)

## Plugins Used

* `@capacitor/camera`
* `@capacitor/preferences`
* `@capacitor/filesystem`
* `@capacitor/haptics`

## Setup

### 1) Install dependencies

```bash
npm install
```

### 2) Run in the browser (web)

```bash
npm run dev
```

### 3) Build web assets

```bash
npm run build
```

### 4) Sync to native projects

```bash
npx cap sync
```

> `sync` copies the build output into the native projects and updates plugins/config.

## Run on Android

### Open Android Studio

```bash
npx cap open android
```

Or run directly (requires emulator/device):

```bash
npx cap run android
```

### Live reload (optional)

```bash
ionic cap run android --livereload --external
```

## Run on iOS (macOS + Xcode)

### Open Xcode

```bash
npx cap open ios
```

Or run directly:

```bash
npx cap run ios
```

### Live reload (optional)

```bash
ionic cap run ios --livereload --external
```

## Notes / Tips

* If you see **"missing dist directory"**, run:

  ```bash
  npm run build
  ```

  before `npx cap copy/sync`.

* **Haptics** usually won’t “feel” on emulators/simulators (it works best on real devices).

* **Preferences** is for small data (flags/settings). Avoid saving large images there; use **Filesystem** and save only file paths.

## Project Purpose

This project is purely for learning and experimentation with Ionic + Capacitor. It’s not intended as production-ready code, but follows solid patterns for:

* state + UI feedback
* mobile-friendly interactions
* native plugin usage

---

If you want to contribute improvements (better UI, additional plugin demos, routing improvements), feel free to open a PR.
