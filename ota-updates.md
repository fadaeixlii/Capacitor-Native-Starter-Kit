# OTA Updates — Ship JS Fixes Without Store Review

One of Capacitor's biggest wins: 90% of your changes are JavaScript and CSS.
Those can deploy instantly via OTA (Over-The-Air) updates.
No store review. No waiting. Minutes, not days.

## What You Can Update via OTA

- JavaScript code changes
- CSS/styling changes
- HTML template changes
- Static assets (images, fonts, icons)
- Configuration files

## What Requires a Store Submission

- Native plugin additions or updates
- Capacitor version upgrades
- Native code changes (Swift, Kotlin, Java)
- New native permissions
- Changes to app capabilities

## Setup with Capgo (recommended for 2026)

```bash
npm install @capgo/capacitor-updater
npx cap sync
```

```typescript
import { CapacitorUpdater } from "@capgo/capacitor-updater";

// Check for updates on app launch
async function checkForUpdates() {
  const update = await CapacitorUpdater.notifyAppReady();
  console.log("Current bundle:", update.bundle);
}
```

## Manual OTA (if you want full control)

If you prefer to host your own bundles:

1. Build your web app: `npm run build`
2. Zip the output directory
3. Upload to your CDN/S3 bucket
4. On app launch, check your server for a newer version
5. Download and extract the new bundle
6. Reload the WebView

## App Store Rules

Apple and Google allow OTA updates for JavaScript and assets with these rules:

1. **No native code changes.** Only JS, CSS, HTML, and static assets.
2. **No new features that change core functionality.** Bug fixes and UI tweaks are fine.
3. **No bypassing review.** Don't ship a minimal app for review then OTA the real app.
4. **User must be able to use the app without the update.** Don't force-block on update.

## Our Setup (aim2balance.ai)

- Web fixes deploy in minutes via OTA
- Native plugin changes batched into monthly store updates
- ~90% of changes are JS/CSS (OTA eligible)
- ~10% are native changes (store submission required)
- Average store review time: 24-48 hours for updates

This split means most bugs get fixed the same day they're found.
No waiting for Apple to approve a one-line CSS fix.
