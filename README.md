# CounterApp (Capacitor 7 + Ionic 8 + React 19 Demo)

A minimal mobile application built to validate the end-to-end **Codemagic iOS build and deployment workflow** (iOS Simulator and real iPhone) before starting iOS development on the Chimple project.

## Tech Stack

- **React 19** + **TypeScript**
- **Ionic 8** (`@ionic/react`)
- **Capacitor 7** (`@capacitor/core`, `@capacitor/cli`, `@capacitor/ios`, `@capacitor/android`)
- **Capacitor Device Plugin** (`@capacitor/device` v7)
- **Vite 6**

## Features

- Clean, responsive, iOS-friendly single-screen UI (`IonPage`, `IonHeader`, `IonContent`, safe-area support)
- **Counter** with **Increment** and **Reset** buttons
- **Text Input** with a **Submit** button that displays the submitted message
- **Device Information** card powered by `@capacitor/device` (`platform`, `model`, `operatingSystem`, `osVersion`, `manufacturer`, `isVirtual`)

## Project Structure

```text
counterapp/
├── android/               # Native Android project (Capacitor 7)
├── ios/                   # Native Xcode project (Capacitor 7)
├── src/
│   ├── pages/Home.tsx     # Main screen (Counter, Input, Device Info)
│   ├── theme/variables.css
│   ├── App.tsx
│   └── main.tsx
├── capacitor.config.ts    # App ID: com.chimple.counterapp
├── codemagic.yaml         # Codemagic CI/CD workflows (iOS & Android)
├── index.html
└── package.json
```

---

## Ubuntu Local Development Setup

### Prerequisites

- **Node.js** 20+ (tested on v24) and **npm**
- **Java JDK 21** and **Android Studio / Android SDK** (for local Android builds)
- **Git**

### 1. Install Dependencies

```bash
npm install
```

### 2. Run in Browser (Web Dev Server)

```bash
npm run dev
```

### 3. Build Web Assets & Sync Native Projects

Whenever you change web code (`src/`), build and sync to native platforms:

```bash
npm run build
npx cap sync
```

Or use the shortcut scripts:

```bash
npm run cap:android   # builds web + syncs android/
npm run cap:ios       # builds web + syncs ios/
```

### 4. Build / Run on Android (Ubuntu)

Open in Android Studio:

```bash
npx cap open android
```

Or build a Debug APK from the terminal:

```bash
cd android
./gradlew assembleDebug
```

Output APK: `android/app/build/outputs/apk/debug/app-debug.apk`

> **Note for Ubuntu:** You cannot compile the iOS Xcode project locally on Linux (`pod install` and `xcodebuild` require macOS). Push the repository (including `ios/`) to GitHub/GitLab/Bitbucket and let **Codemagic** build it on a macOS runner.

---

## Codemagic iOS Build & Deployment Instructions

This repo includes a ready-to-use [`codemagic.yaml`](codemagic.yaml) with three workflows:
- `ios-simulator-debug` — Builds a `.app` bundle for the **iOS Simulator** (no Apple Developer signing required).
- `ios-device-release` — Builds a signed `.ipa` for a **real iPhone** (Development / Ad-Hoc / App Store).
- `android-debug` — Builds an Android Debug APK.

### Step 1: Push Project to Git

Initialize Git and push to GitHub, GitLab, or Bitbucket:

```bash
git init
git add .
git commit -m "Initial CounterApp demo with Capacitor 7"
git branch -M main
git remote add origin <YOUR_GIT_REPO_URL>
git push -u origin main
```

### Step 2: Connect Repository in Codemagic

1. Log in to [Codemagic](https://codemagic.io/).
2. Click **Add application** and select your Git provider and repository.
3. Choose **Capacitor / Ionic** (or **Detect from `codemagic.yaml`**).
4. Codemagic will automatically detect `codemagic.yaml` in the root directory.

### Step 3: Test iOS Simulator Build (`ios-simulator-debug`)

1. In Codemagic, select the **`ios-simulator-debug`** workflow and click **Start new build**.
2. Codemagic will:
   - Run `npm ci` and `npm run build`
   - Run `npx cap sync ios`
   - Run `pod install` inside `ios/App`
   - Run `xcodebuild` for `iphonesimulator`
3. Download the generated `.app` artifact from the build artifacts section.
4. On any Mac with Xcode installed, drag-and-drop the `.app` onto an open iOS Simulator (or run `xcrun simctl install booted App.app`).

### Step 4: Build & Install on a Real iPhone (`ios-device-release`)

To install on a physical iPhone, Apple code signing is required:

1. **Apple Developer Account:** Ensure you have an active Apple Developer Program membership.
2. **Register Bundle ID:** In [Apple Developer](https://developer.apple.com/), register the App ID `com.chimple.counterapp` (or update `appId` in `capacitor.config.ts`, `ios/App/App.xcodeproj`, and `codemagic.yaml` if you use a different Bundle ID).
3. **Register Test iPhone UDID:** Add your iPhone's UDID under **Certificates, Identifiers & Profiles -> Devices** (for Development / Ad-Hoc builds).
4. **Configure Automatic Signing in Codemagic:**
   - Go to **Codemagic -> Teams / User settings -> Integrations -> App Store Connect**.
   - Add an **App Store Connect API Key** (Issuer ID, Key ID, `.p8` file) and name the integration `codemagic` (matching `integrations.app_store_connect: codemagic` in `codemagic.yaml`).
5. **Run Workflow:**
   - Select **`ios-device-release`** in Codemagic and click **Start new build**.
   - Note: `distribution_type` in `codemagic.yaml` is set to `development` (you can switch it to `ad_hoc` or `app_store` for TestFlight).
6. **Install `.ipa` on iPhone:**
   - Download the `.ipa` artifact from Codemagic (or use Codemagic's QR code / email install link for Ad-Hoc/Development builds, or TestFlight if using `app_store`).
