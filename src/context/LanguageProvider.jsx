import { useEffect, useState } from 'react';
import { LanguageContext } from './languageContext';

const STORAGE_KEY = 'tapway_web_lang';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const isArabic = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.title = isArabic
      ? 'TapWay — المواصلات الذكية والدفع باللمس'
      : 'TapWay — Smart Egyptian Transit & Contactless Wallet';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in private browsing modes
    }
  }, [lang, isArabic]);

  const toggleLang = () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));

  return (
    <LanguageContext.Provider value={{ lang, isArabic, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
