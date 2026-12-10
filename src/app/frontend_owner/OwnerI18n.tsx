// @ts-nocheck
'use client';

// RESPONSIBILITY: Renders the OwnerI18n component. Receives data via props/hooks.

import React, { createContext, useContext, useState, useEffect } from 'react';

import { dictionaries } from '@/app/frontend_owner/owner_i18n/owner_i18n_constants/OwnerI18nDictionaries';

type Language = 'en' | 'hi';

export type DictKey = keyof typeof dictionaries.en;

interface I18nContextProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: DictKey) => string;
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

export const OwnerI18nProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('spg_ui_owner_lang') as Language;
    if (saved === 'en' || saved === 'hi') {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('spg_ui_owner_lang', newLang);
  };

  const t = (key: DictKey): string => {
    return dictionaries[lang][key] || dictionaries.en[key] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useOwnerI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useOwnerI18n must be used within OwnerI18nProvider');
  }
  return context;
};
