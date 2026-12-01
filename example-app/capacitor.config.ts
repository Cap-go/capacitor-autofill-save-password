import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.capgo.autofill.save.password.example',
  appName: '@capgo/capacitor-autofill-save-password',
  webDir: 'dist',
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
    },
  },
};

export default config;
