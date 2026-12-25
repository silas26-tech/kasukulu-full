import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kasukulu.learning',
  appName: 'Kasukulu',
  webDir: 'dist',
  // Keep the Android WebView on the live Kasukulu origin so existing /api routes and WebSockets work unchanged.
  server: { url: 'https://kasukulu.vercel.app', androidScheme: 'https' },
  plugins: {
    SplashScreen: {
      launchShowDuration: 900,
      launchAutoHide: true,
      backgroundColor: '#F5F8F2',
      androidSplashResourceName: 'splash',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#F5F8F2',
      overlaysWebView: false,
    },
  },
};
export default config;
