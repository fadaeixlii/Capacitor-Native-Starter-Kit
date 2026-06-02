# Capacitor Native Starter Kit

Ship your existing web app to iOS and Android without rewriting it.

This repo contains the configuration, plugins, and checklists I used to ship
a Next.js app (10,000+ daily sessions) to both app stores in about 4 weeks.
Not the "2-5 hours" the tutorials promise. But not the 8-12 week React Native
rewrite either.

## What's Inside

```
├── README.md                  ← you're here
├── capacitor.config.ts        ← production-ready Capacitor config
├── camera-setup.md            ← camera plugin with Android fallback
├── push-setup.md              ← Firebase push notifications (the .p8 vs .p12 fix)
├── deeplinks-setup.md         ← deep links for iOS + Android
├── appstore-checklist.md      ← 2026 App Store submission checklist
├── ota-updates.md             ← OTA update setup for instant deploys
├── .well-known/
│   ├── assetlinks.json        ← Android deep link verification (template)
│   └── apple-app-site-association  ← iOS universal links (template)
├── .gitignore
├── LICENSE
└── .claude/
    └── commands/
        ├── cap-init.md        ← /cap-init: scaffold Capacitor in existing project
        ├── cap-build.md       ← /cap-build: build and sync to native platforms
        └── cap-release.md     ← /cap-release: pre-submission checklist runner
```

## Quick Setup

### 1. Add Capacitor to your existing web app

```bash
npm install @capacitor/core @capacitor/cli
npx cap init "YourApp" "com.yourcompany.yourapp"
npx cap add ios
npx cap add android
```

### 2. Install required plugins

```bash
# Camera with PWA fallback
npm install @capacitor/camera @ionic/pwa-elements

# Push notifications (use community plugin, not official)
npm install @capacitor-firebase/messaging

# Deep links
npm install @capacitor/app

# Status bar + keyboard (common view fixes)
npm install @capacitor/status-bar @capacitor/keyboard
```

### 3. Copy the config

Copy `capacitor.config.ts` to your project root. Update `appId` and `appName`.

### 4. Follow the setup guides

1. [camera-setup.md](camera-setup.md) — camera with Android crash fallback
2. [push-setup.md](push-setup.md) — Firebase push (avoid the .p8 silent failure)
3. [deeplinks-setup.md](deeplinks-setup.md) — deep links for both platforms
4. [ota-updates.md](ota-updates.md) — ship JS fixes without store review
5. [appstore-checklist.md](appstore-checklist.md) — don't get rejected on first try

### 5. Build and run

```bash
npm run build
npx cap sync
npx cap open ios      # opens Xcode
npx cap open android  # opens Android Studio
```

## Timeline Reality Check

| Task | Tutorial estimate | Real production time |
|---|---|---|
| Basic shell (runs in simulator) | "2-5 hours" | 1-2 days |
| Camera with device fallbacks | "just install the plugin" | 2-3 days |
| Push notifications (Firebase) | "follow the docs" | 2-3 days |
| Deep links (both platforms) | "add a config file" | 1 day |
| View bugs (scroll, keyboard, status bar) | not mentioned | 2-3 days |
| App Store submission + approval | not mentioned | 3-7 days |
| **Total** | **"2-5 hours"** | **3-4 weeks** |

Still 3-4x faster than a React Native rewrite (8-12 weeks).

## Common Gotchas I Hit

1. **Camera crashes on Samsung Android 12** — use specific camera options + file picker fallback
2. **Push notifications: .p8 vs .p12** — Firebase Console test messages fail silently with .p8 keys
3. **Deep links need server-side files** — `assetlinks.json` and `apple-app-site-association` must be hosted on your domain
4. **iPad screenshots required** — even if you don't target iPad, App Store wants them if iPad support is enabled
5. **Xcode 26 required** — since April 2026, all App Store uploads need Xcode 26

## Author

**Mohammad M.** — Full-stack developer shipping production apps with Capacitor, Next.js, and Claude Code.

- [LinkedIn](https://linkedin.com/in/fadaeixlii)
- [GitHub](https://github.com/fadaeixlii)

---

Star this repo if it saved you time. Follow for more.
