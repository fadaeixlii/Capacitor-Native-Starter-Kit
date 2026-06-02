---
description: Build web app and sync to native platforms. Run before opening Xcode or Android Studio.
allowed-tools: [Bash, Read]
---

# Build and Sync

## Steps
1. READ package.json to find the build command (usually `npm run build`).
2. Run the build command.
3. Run `npx cap sync` to copy web assets to iOS and Android.
4. Check for common issues:
   - Verify `webDir` in capacitor.config.ts matches the build output directory.
   - Verify no TypeScript errors in the build output.
5. Print: "Build synced. Run `npx cap open ios` or `npx cap open android`."
