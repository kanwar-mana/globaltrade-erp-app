import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.globaltrade.erp',
  appName: 'GlobalTrade ERP',
  webDir: 'www',

  server: {
    url: 'https://erp-globaltrade.com/Auth/MobileSplash',
    allowNavigation: [
      'erp-globaltrade.com',
      '*.erp-globaltrade.com',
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
      backgroundColor: '#176CC4',
      overlaysWebView: false,
    },
  },
};

export default config;
