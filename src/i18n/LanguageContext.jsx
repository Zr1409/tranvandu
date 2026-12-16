import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'vandu_portfolio_lang_v1';
const LanguageContext = createContext(null);

function readSavedLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'vi' || saved === 'en') return saved;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

/** Provides `lang` ('vi' | 'en') and `t({ vi, en })` to pick the right text. */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readSavedLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((l) => (l === 'vi' ? 'en' : 'vi')),
      t: (text) => (text && typeof text === 'object' ? text[lang] : text),
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
