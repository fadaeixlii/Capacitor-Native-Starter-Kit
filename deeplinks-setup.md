# Deep Links Setup — iOS + Android

Deep links let users tap a URL (yourapp.com/chat/123) and land inside
your native app instead of the browser. Both platforms need server-side
verification files AND client-side routing.

## Server-Side: Verification Files

### Android: assetlinks.json

Host at: `https://yourdomain.com/.well-known/assetlinks.json`

Template in `.well-known/assetlinks.json`:

```json
[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "com.yourcompany.yourapp",
      "sha256_cert_fingerprints": [
        "YOUR_SHA256_FINGERPRINT_HERE"
      ]
    }
  }
]
```

Get your SHA256 fingerprint:
```bash
# Debug key
keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android

# Release key
keytool -list -v -keystore your-release-key.jks -alias your-alias
```

### iOS: apple-app-site-association

Host at: `https://yourdomain.com/.well-known/apple-app-site-association`

Template in `.well-known/apple-app-site-association`:

```json
{
  "applinks": {
    "apps": [],
    "details": [
      {
        "appID": "TEAMID.com.yourcompany.yourapp",
        "paths": ["/chat/*", "/profile/*", "/settings"]
      }
    ]
  }
}
```

Replace TEAMID with your Apple Developer Team ID.

**Important:** This file must be served with `Content-Type: application/json`.
No file extension. No redirect. Must be HTTPS.

## Client-Side: Route Handling

```typescript
import { App } from "@capacitor/app";

// Listen for deep link opens
App.addListener("appUrlOpen", (event) => {
  const url = new URL(event.url);
  const path = url.pathname;

  // Route based on path
  if (path.startsWith("/chat/")) {
    const chatId = path.split("/chat/")[1];
    router.push(`/chat/${chatId}`);
  } else if (path.startsWith("/profile/")) {
    const userId = path.split("/profile/")[1];
    router.push(`/profile/${userId}`);
  } else {
    router.push(path);
  }
});
```

Add this listener in your app's root component or entry point.
It must be registered before the app finishes loading.

## Android Configuration

In `android/app/src/main/AndroidManifest.xml`, add inside the `<activity>` tag:

```xml
<intent-filter android:autoVerify="true">
  <action android:name="android.intent.action.VIEW" />
  <category android:name="android.intent.category.DEFAULT" />
  <category android:name="android.intent.category.BROWSABLE" />
  <data android:scheme="https" android:host="yourdomain.com" />
</intent-filter>
```

## iOS Configuration

In Xcode: Target → Signing & Capabilities → Associated Domains:
```
applinks:yourdomain.com
```

## Testing

### Android
```bash
adb shell am start -a android.intent.action.VIEW -d "https://yourdomain.com/chat/123"
```

### iOS
```bash
xcrun simctl openurl booted "https://yourdomain.com/chat/123"
```

## Gotchas

1. **Android 12+:** If `assetlinks.json` has errors, links NEVER open in your app.
   Validate at: https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://yourdomain.com
2. **iOS:** The `apple-app-site-association` file is cached aggressively.
   Changes can take hours to propagate. Test with a fresh install.
3. **In-app browsers:** Deep links from in-app browsers (Gmail, Instagram) may
   not trigger the app open. This is a known Capacitor limitation.

## Testing Checklist

- [ ] assetlinks.json accessible at yourdomain.com/.well-known/assetlinks.json
- [ ] apple-app-site-association accessible (no file extension, correct content-type)
- [ ] Deep link opens app on Android
- [ ] Deep link opens app on iOS
- [ ] Correct screen loads after deep link tap
- [ ] App handles unknown paths gracefully
