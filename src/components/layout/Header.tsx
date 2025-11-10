'use client';
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n/config';
import { useEffect, useState } from 'react';

export default function Header() {
  const { t } = useTranslation();
  const [currentLang, setCurrentLang] = useState(i18n.language);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
  };

  useEffect(() => {
    // Cập nhật state khi ngôn ngữ đổi
    const onLanguageChanged = (lang: string) => {
      setCurrentLang(lang);
    };
    i18n.on('languageChanged', onLanguageChanged);

    // Dọn dẹp listener khi unmount
    return () => {
      i18n.off('languageChanged', onLanguageChanged);
    };
  }, []);

  return (
    <header className="flex justify-between items-center h-12 px-6 border-b border-gray-200 bg-white shadow-sm">
      <div className="font-semibold text-lg text-gray-700">{t('dashboard')}</div>

      <div className="flex items-center space-x-2">
        <label htmlFor="language" className="text-sm text-gray-500">
          {t('language')}:
        </label>
        <select
          id="language"
          onChange={handleLanguageChange}
          value={currentLang}
          className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="vi">🇻🇳 Vietnamese</option>
          <option value="en">🇺🇸 English</option>
        </select>
      </div>
    </header>
  );
}
