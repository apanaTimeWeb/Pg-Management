'use client';
export type AdminAccommodationPropertiesLanguage = 'en' | 'hi';
export type AdminAccommodationPropertiesTranslate = (en: string, hi: string) => string;
/** Temporary bilingual seam; B13 owns canonical leaf locale JSON. No storage or host assumption. */
export const adminAccommodationPropertiesTranslate = (language: AdminAccommodationPropertiesLanguage): AdminAccommodationPropertiesTranslate =>
  (en, hi) => language === 'hi' ? hi : en;
export type AdminAccommodationPropertiesState = 'blocked' | 'loading' | 'empty' | 'error' | 'timeout' | 'unauthorized' | 'forbidden';
export function AdminAccommodationPropertiesEmptyState({ state, language = 'en', onRetry }: {
  state: AdminAccommodationPropertiesState; language?: AdminAccommodationPropertiesLanguage; onRetry?: () => void;
}) {
  const t = adminAccommodationPropertiesTranslate(language);
  const messages: Record<AdminAccommodationPropertiesState, [string,string]> = {
    blocked: [t('Property access unavailable','संपत्ति की पहुँच उपलब्ध नहीं है'),t('Verified server access is required. No changes can be saved.','सत्यापित सर्वर पहुँच आवश्यक है। बदलाव सहेजे नहीं जा सकते।')],
    loading: [t('Loading properties','संपत्तियाँ लोड हो रही हैं'),t('Please wait for the property data.','संपत्ति डेटा आने तक प्रतीक्षा करें।')],
    empty: [t('No property records','कोई संपत्ति रिकॉर्ड नहीं'),t('No records were returned for this selection.','इस चयन के लिए कोई रिकॉर्ड नहीं मिला।')],
    error: [t('Unable to load property','संपत्ति लोड नहीं हुई'),t('Try the request again.','अनुरोध फिर से करें।')],
    timeout: [t('Request timed out','अनुरोध का समय समाप्त'),t('Try again when the connection is available.','कनेक्शन उपलब्ध होने पर फिर प्रयास करें।')],
    unauthorized: [t('Session expired','सत्र समाप्त'),t('Sign in through the verified portal.','सत्यापित पोर्टल से लॉग इन करें।')],
    forbidden: [t('Access restricted','पहुँच प्रतिबंधित'),t('Ask your authorized administrator for access.','अपने अधिकृत प्रशासक से पहुँच के लिए कहें।')],
  };
  return <section role={state === 'loading' ? 'status' : 'region'} aria-label={messages[state][0]} aria-busy={state === 'loading'} className="min-h-64 rounded-xl border border-border bg-card p-6 text-primary-text space-y-3">
    <h2 className="text-lg font-semibold">{messages[state][0]}</h2><p className="text-sm text-secondary">{messages[state][1]}</p>
    {state === 'loading' && <div aria-hidden="true" className="grid gap-3 sm:grid-cols-2">{[1,2,3,4].map(i=><div key={i} className="h-24 rounded-lg bg-skeleton-base motion-safe:animate-pulse"/>)}</div>}
    {(state === 'error' || state === 'timeout') && <button type="button" disabled={!onRetry} onClick={onRetry} className="min-h-10 rounded-lg border border-border bg-input px-4 focus-visible:outline-2 focus-visible:outline-border-focus">{t('Retry','फिर प्रयास करें')}</button>}
  </section>;
}
