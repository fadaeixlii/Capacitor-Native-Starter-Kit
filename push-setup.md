# Push Notification Setup — Firebase + Capacitor

This is the setup that works in production. Not the one in the official docs.

The official @capacitor/push-notifications plugin works but has gaps.
Use @capacitor-firebase/messaging instead. It handles FCM tokens,
rich notifications, and background messages more reliably.

## The .p8 vs .p12 Problem (read this first)

**APNs .p8 keys** work for production push sends but **fail silently** on
Firebase Console test messages and campaigns. Zero error. Zero log. Just silence.

**APNs .p12 certificates** work for everything: test messages, campaigns,
and production sends.

If you're debugging why test pushes never arrive: check your key type.
This cost us 2 days.

## Install

```bash
npm install @capacitor-firebase/messaging firebase
```

## Firebase Setup

### Android
1. Create a Firebase project at console.firebase.google.com
2. Add an Android app with your `appId` from `capacitor.config.ts`
3. Download `google-services.json` → place in `android/app/`
4. Add to `android/app/build.gradle`:
   ```groovy
   apply plugin: 'com.google.gms.google-services'
   ```

### iOS
1. Add an iOS app in the same Firebase project
2. Download `GoogleService-Info.plist` → place in `ios/App/App/`
3. Enable Push Notifications capability in Xcode
4. Generate APNs .p12 certificate (not .p8) in Apple Developer Portal
5. Upload the .p12 to Firebase Console → Project Settings → Cloud Messaging

## Usage

```typescript
import { FirebaseMessaging } from "@capacitor-firebase/messaging";

// Request permission and get token
async function initPush() {
  const permission = await FirebaseMessaging.requestPermissions();

  if (permission.receive === "granted") {
    const { token } = await FirebaseMessaging.getToken();
    console.log("FCM Token:", token);
    // Send this token to your backend
    await sendTokenToServer(token);
  }
}

// Listen for foreground messages
FirebaseMessaging.addListener("notificationReceived", (event) => {
  console.log("Push received in foreground:", event.notification);
  // Show in-app notification or update UI
});

// Listen for notification taps (foreground + background)
FirebaseMessaging.addListener("notificationActionPerformed", (event) => {
  console.log("User tapped notification:", event.notification);
  const data = event.notification.data;
  // Route to the right screen based on notification data
  if (data?.screen) {
    router.push(data.screen);
  }
});

// Handle token refresh
FirebaseMessaging.addListener("tokenReceived", (event) => {
  console.log("Token refreshed:", event.token);
  sendTokenToServer(event.token);
});
```

## Testing

1. Get your FCM token from the console log
2. Go to Firebase Console → Messaging → New Campaign
3. Target: Single Device → paste the FCM token
4. Send test message
5. Verify it arrives on both iOS and Android

**If it doesn't arrive on iOS:** check that you uploaded a .p12 certificate
(not .p8 key) to Firebase Console.

## Testing Checklist

- [ ] Permission dialog appears on first launch
- [ ] FCM token is generated and sent to backend
- [ ] Test push arrives on Android (foreground)
- [ ] Test push arrives on Android (background)
- [ ] Test push arrives on iOS (foreground)
- [ ] Test push arrives on iOS (background)
- [ ] Tapping notification routes to correct screen
- [ ] Token refresh updates the backend
