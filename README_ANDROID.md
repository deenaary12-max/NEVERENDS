# NEVERENDS Mobile App - APK Build Instructions

To build a production APK for your NEVERENDS application, follow these steps:

## Prerequisites
1. Install [Node.js](https://nodejs.org/)
2. Install [Android Studio](https://developer.android.com/studio)
3. Install [Capacitor](https://capacitorjs.com/)

## Steps to Build APK

### 1. Initialize Capacitor
Run the following commands in your project root:
```bash
npm install @capacitor/core @capacitor/cli
npx cap init NEVERENDS com.neverends.app --web-dir dist
```

### 2. Add Android Platform
```bash
npm install @capacitor/android
npx cap add android
```

### 3. Build Web Assets
```bash
npm run build
```

### 4. Sync assets with Android
```bash
npx cap sync
```

### 5. Open in Android Studio
```bash
npx cap open android
```

### 6. Build APK in Android Studio
1. In Android Studio, wait for Gradle sync to complete.
2. Go to **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**.
3. Once finished, a notification will appear. Click 'locate' to find your `app-debug.apk`.

## Firebase Configuration
Make sure to add your `google-services.json` file inside the `android/app/` directory of the generated Android project.

## Production Release
For a Release APK, go to **Build** > **Generate Signed Bundle / APK**. Follow the wizard to create a keystore and sign your app for Play Store submission.
