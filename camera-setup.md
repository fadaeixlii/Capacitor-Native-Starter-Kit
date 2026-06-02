# Camera Setup — Capacitor

The camera plugin is the first thing that breaks in production.
Here's the setup that handles Samsung crashes, iOS WebView limits,
and PWA fallback.

## Install

```bash
npm install @capacitor/camera @ionic/pwa-elements
```

## Register PWA Elements (required)

In your app entry point (main.ts, _app.tsx, index.tsx):

```typescript
import { defineCustomElements } from "@ionic/pwa-elements/loader";

// Call after app is mounted
defineCustomElements(window);
```

Without this, the camera falls back to a basic `<input type="file">` picker.
Users see an ugly file dialog instead of a camera viewfinder.

## Camera Usage

```typescript
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { Capacitor } from "@capacitor/core";

async function takePhoto() {
  try {
    const image = await Camera.getPhoto({
      quality: 80,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Prompt, // let user choose camera or gallery
      // These options help with Android crashes:
      width: 1024,
      height: 1024,
      correctOrientation: true,
      saveToGallery: false,
    });

    return image.webPath;
  } catch (error) {
    // User cancelled or camera unavailable
    if (error instanceof Error && error.message === "User cancelled photos app") {
      return null;
    }

    // Fallback: offer file picker if camera fails
    console.error("Camera failed, falling back to file picker:", error);
    return fallbackFilePicker();
  }
}

async function fallbackFilePicker() {
  try {
    const image = await Camera.getPhoto({
      quality: 80,
      resultType: CameraResultType.Uri,
      source: CameraSource.Photos, // gallery only, no camera
      width: 1024,
      height: 1024,
    });
    return image.webPath;
  } catch {
    return null;
  }
}
```

## Platform-Specific Notes

### Android
- Samsung devices on Android 12 crash with the native camera API.
  The `width` + `height` constraints help. The fallback catches the rest.
- Add camera permission to `android/app/src/main/AndroidManifest.xml`:
  ```xml
  <uses-permission android:name="android.permission.CAMERA" />
  ```

### iOS
- Camera works in Capacitor's WKWebView but NOT in Safari PWA mode.
  This is an Apple limitation. The native app build handles it fine.
- Add to `Info.plist`:
  ```xml
  <key>NSCameraUsageDescription</key>
  <string>We need camera access to take photos</string>
  <key>NSPhotoLibraryUsageDescription</key>
  <string>We need photo library access to select images</string>
  ```

### Web (PWA)
- Requires PWA Elements for the camera UI.
- Falls back to file picker on browsers that don't support getUserMedia.
- Chrome on iOS doesn't support camera access in PWA mode.

## Testing Checklist

- [ ] Camera opens on iOS simulator
- [ ] Camera opens on Android emulator
- [ ] Camera opens on physical Samsung device (Android 12+)
- [ ] Camera opens on physical iPhone
- [ ] Gallery picker works on all platforms
- [ ] Fallback triggers when camera is unavailable
- [ ] Image displays correctly after capture
- [ ] Cancel button doesn't crash the app
