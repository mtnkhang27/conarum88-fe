'use client';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import vi from '../locales/vi.json';
import LanguageDetector from 'i18next-browser-languagedetector';
if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: { en: { translation: en }, vi: { translation: vi } },
      lng: 'vi',
      fallbackLng: 'en',
      interpolation: { escapeValue: false },
    });
}

export default i18n;
