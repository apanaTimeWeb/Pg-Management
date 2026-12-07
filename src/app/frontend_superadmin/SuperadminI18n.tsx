// RESPONSIBILITY: Renders the SuperadminI18n component.
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

import { readSuperadminLanguage, writeSuperadminLanguage } from '@/app/frontend_superadmin/SuperadminLanguagePreference';
import type { SuperadminLanguage } from '@/app/frontend_superadmin/SuperadminLanguagePreference';
type Language = SuperadminLanguage;

const en = {
  dashboard: 'Dashboard',
  ownerRequests: 'Owner Requests',
  owners: 'PG Owners',
  tickets: 'Tickets',
  subscriptions: 'Subscriptions',
  reports: 'Reports',
  settings: 'Settings',
  logout: 'Logout',
  welcome: 'Welcome',
  quickActions: 'Quick Actions',
  recentActivity: 'Recent Activity'
};

const hi = {
  dashboard: 'डैशबोर्ड (Dashboard)',
  ownerRequests: 'मालिक अनुरोध (Owner Requests)',
  owners: 'पीजी मालिक (PG Owners)',
  tickets: 'टिकट (Tickets)',
  subscriptions: 'सब्सक्रिप्शन (Subscriptions)',
  reports: 'रिपोर्ट (Reports)',
  settings: 'सेटिंग्स (Settings)',
  logout: 'लॉग आउट (Logout)',
  welcome: 'स्वागत है',
  quickActions: 'त्वरित कार्रवाई',
  recentActivity: 'हाल की गतिविधि'
};

const dictionaries = { en, hi };
export type DictKey = keyof typeof en;

interface I18nContextProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

export const SuperadminI18nProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    const saved = readSuperadminLanguage();
    if (saved) setLangState(saved);
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    writeSuperadminLanguage(newLang);
  };

  const t = (key: string): string => {
    if (!Object.prototype.hasOwnProperty.call(dictionaries.en, key)) return key;
    const known = key as DictKey;
    return dictionaries[lang][known] || dictionaries.en[known];
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useSuperadminI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useSuperadminI18n must be used within SuperadminI18nProvider');
  }
  return context;
};
