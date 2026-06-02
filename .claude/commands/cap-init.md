---
description: Scaffold Capacitor in an existing web project. Installs core + CLI, adds iOS and Android platforms, installs common plugins.
argument-hint: <app-name> <app-id> — e.g. MyApp com.mycompany.myapp
allowed-tools: [Bash, Read, Write]
---

# Initialize Capacitor

## Steps
1. Install Capacitor core and CLI:
   ```
   npm install @capacitor/core @capacitor/cli
   ```
2. Initialize with the provided app name and ID:
   ```
   npx cap init [app-name] [app-id]
   ```
3. Add platforms:
   ```
   npx cap add ios
   npx cap add android
   ```
4. Install essential plugins:
   ```
   npm install @capacitor/camera @ionic/pwa-elements
   npm install @capacitor-firebase/messaging firebase
   npm install @capacitor/app @capacitor/status-bar @capacitor/keyboard
   ```
5. Copy the capacitor.config.ts template from this repo to the project root.
   Update appId and appName.
6. Run `npx cap sync` to sync web assets to native platforms.
7. Print next steps: "Run `npx cap open ios` or `npx cap open android` to open in IDE."
