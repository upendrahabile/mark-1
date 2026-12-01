import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.chimple.counterapp',
  appName: 'CounterApp',
  webDir: 'dist',
  ios: {
    contentInset: 'automatic',
  },
};

export default config;
