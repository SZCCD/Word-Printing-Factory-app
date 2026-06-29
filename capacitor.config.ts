import { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.wordmag.app',
  appName: 'WordMag 单词杂志社',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#faf8f0',
    },
    StatusBar: {
      style: 'dark',
      backgroundColor: '#faf8f0',
    }
  }
}

export default config
