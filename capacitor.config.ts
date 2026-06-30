import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.worldofBlash World',
  appName: 'World of Blash World',
  webDir: 'dist',
  bundledWebRuntime: false,
  plugins: {
    LiveUpdates: {
      appId: '9fa1b0c1',
      channel: 'Production',
      autoUpdateMethod: 'background',
      maxVersions: 2,
    },
  },
  server: {
    androidScheme: 'http',
  },
  ios: {
    contentInset: 'never',
  },
};

export default config;
