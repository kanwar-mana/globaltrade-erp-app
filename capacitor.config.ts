import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.globaltrade.erp',
  appName: 'GlobalTrade ERP',
  webDir: 'www',

  server: {
    url: 'https://erp-globaltrade.com/Auth/SelectCompany',
    allowNavigation: [
      'erp-globaltrade.com',
      '*.erp-globaltrade.com',
    ],
    cleartext: true,
  },

  android: {
    backgroundColor: '#1976d2',
  },

  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 2000,
      backgroundColor: '#1976d2',
      androidScaleType: 'CENTER_CROP',
      showSpinner: true,
      spinnerColor: '#ffffff',
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#00000000',
      overlaysWebView: true,
    },
  },
};

export default config;

