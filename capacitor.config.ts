import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.globaltrade.erp',
  appName: 'GlobalTrade ERP',
  webDir: 'www',

  server: {
    url: 'https://unorientally-unfulfilled-arturo.ngrok-free.dev/Auth/MobileSplash',
    allowNavigation: [
      'erp-globaltrade.com',
      '*.erp-globaltrade.com',
      '*.ngrok-free.dev',
      '*.ngrok-free.app',
    ],
    cleartext: true,
  },

  android: {
    backgroundColor: '#ffffff',
  },

  plugins: {
    SplashScreen: {
      launchAutoHide: false,
      launchShowDuration: 0,
      backgroundColor: '#ffffff',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#176bc4c6',
      overlaysWebView: false,
    },
  },
};

export default config;
