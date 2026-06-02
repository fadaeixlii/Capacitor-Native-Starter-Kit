import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.yourcompany.yourapp",
  appName: "YourApp",
  webDir: "out", // or "dist", ".next/static", etc.
  server: {
    // Use this for development only:
    // url: "http://192.168.1.100:3000",
    // cleartext: true,

    // Production: serve from local files
    androidScheme: "https",
  },
  plugins: {
    Camera: {
      // Prefer rear camera, fall back gracefully
      presentationStyle: "fullscreen",
    },
    Keyboard: {
      // Prevent keyboard from pushing the viewport up
      resize: "body",
      resizeOnFullScreen: true,
    },
    StatusBar: {
      // Transparent status bar overlaying content
      overlaysWebView: true,
      style: "dark",
    },
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 2000,
      backgroundColor: "#0F0A2E",
    },
  },
  ios: {
    contentInset: "automatic",
    scrollEnabled: true,
  },
  android: {
    // Fix for Android 12+ back gesture
    backgroundColor: "#0F0A2E",
    allowMixedContent: true,
  },
};

export default config;
