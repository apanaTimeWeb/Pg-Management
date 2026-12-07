// Role-owned, non-sensitive preference. Storage failure must not prevent rendering.
export type SuperadminLanguage = 'en' | 'hi';
const LANGUAGE_KEY = 'spg_ui_superadmin_lang';

export function readSuperadminLanguage(): SuperadminLanguage | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(LANGUAGE_KEY);
    return value === 'en' || value === 'hi' ? value : null;
  } catch { return null; }
}

export function writeSuperadminLanguage(language: SuperadminLanguage): boolean {
  if (typeof window === 'undefined' || (language !== 'en' && language !== 'hi')) return false;
  try { window.localStorage.setItem(LANGUAGE_KEY, language); return true; }
  catch { return false; }
}
