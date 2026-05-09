import i18n, { type Resource } from 'i18next';
import { initReactI18next } from 'react-i18next';
import commonEn from '@shared/i18n/locales/en/common.json';
import authEn from '@shared/i18n/locales/en/auth.json';
import exampleEn from '@shared/i18n/locales/en/example.json';
import commonAr from '@shared/i18n/locales/ar/common.json';
import authAr from '@shared/i18n/locales/ar/auth.json';
import exampleAr from '@shared/i18n/locales/ar/example.json';
import type { Locale } from '@shared/i18n/types/i18n.types';

const resources: Resource = {
  en: { common: commonEn, auth: authEn, example: exampleEn },
  ar: { common: commonAr, auth: authAr, example: exampleAr },
};

let initialized = false;

export const initI18n = async (locale: Locale): Promise<void> => {
  if (!initialized) {
    await i18n.use(initReactI18next).init({
      resources,
      lng: locale,
      fallbackLng: 'en',
      defaultNS: 'common',
      interpolation: { escapeValue: false },
      compatibilityJSON: 'v4',
    });
    initialized = true;
    return;
  }
  if (i18n.language !== locale) {
    await i18n.changeLanguage(locale);
  }
};

export { i18n };
