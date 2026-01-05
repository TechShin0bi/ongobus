// src/config/i18n/i18n.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { Platform, NativeModules, I18nManager } from 'react-native';
import enTranslation from './locales/en/translation.json';
import frTranslation from './locales/fr/translation.json';

const getDeviceLanguage = (): string => {
  try {
    // For iOS
    if (Platform.OS === 'ios') {
      // Try the new API first (iOS 13+)
      if (NativeModules.SettingsManager?.settings?.AppleLanguages?.[0]) {
        return NativeModules.SettingsManager.settings.AppleLanguages[0].split('-')[0];
      }
      // Fallback to the old API
      if (NativeModules.SettingsManager?.settings?.AppleLocale) {
        return NativeModules.SettingsManager.settings.AppleLocale.split('_')[0];
      }
    }
    
    // For Android
    if (Platform.OS === 'android') {
      return NativeModules.I18nManager.localeIdentifier?.split('_')[0] || 'en';
    }
  } catch (error) {
    console.warn('Error getting device language:', error);
  }
  
  // Default to English if we can't determine the device language
  return 'en';
};

const resources = {
  en: {
    translation: enTranslation,
  },
  fr: {
    translation: frTranslation,
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getDeviceLanguage(),
    fallbackLng: 'en',
    compatibilityJSON: 'v4',
    debug: false,
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;