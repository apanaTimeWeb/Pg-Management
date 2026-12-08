"use client";

import { useId } from 'react';
import type { AdminNavigationTranslate } from '@/app/frontend_admin/admin_navigation/config/admin_navigation.config';

// UI projection only; not a server DTO. Host must supply an authorized list and
// validate every scope transition. No owner identity derivation or persistence.
export type AdminNavigationPropertyOption = Readonly<{ id: string; name: string }>;
export type AdminNavigationPropertyState = Readonly<{
  options: readonly AdminNavigationPropertyOption[];
  selection: string | null;
  allowAll: boolean;
  status: 'unavailable' | 'loading' | 'error' | 'ready';
  onSelect?: (id: string) => void;
  onRetry?: () => void;
}>;

export function AdminNavigationPropertySelector({ state, t }: {
  state: AdminNavigationPropertyState;
  t: AdminNavigationTranslate;
}) {
  const id = useId();
  const options = state.options.filter((option) => option.id !== '' && option.id !== 'all');
  const allowed = (value: string) => value === 'all' ? state.allowAll : options.some((option) => option.id === value);
  const selection = state.selection !== null && allowed(state.selection) ? state.selection : '';
  const enabled = state.status === 'ready' && !!state.onSelect && (state.allowAll || options.length > 0);
  const message = state.status === 'loading' ? t('propertyLoading')
    : state.status === 'error' ? t('propertyError')
    : state.status === 'unavailable' ? t('unavailable')
    : !options.length && !state.allowAll ? t('propertyEmpty') : null;
  return (
    <div className="min-w-0 space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-primary-text">{t('property')}</label>
      <select id={id} value={selection} disabled={!enabled} aria-describedby={message ? `${id}-status` : undefined}
        className="min-h-11 w-full max-w-full rounded-lg border border-border bg-input px-3 text-primary-text focus-visible:outline-2 focus-visible:outline-border-focus disabled:text-disabled"
        onChange={(event) => {
          const value = event.currentTarget.value;
          if (enabled && allowed(value)) state.onSelect?.(value);
        }}>
        <option value="" disabled>{t('noProperty')}</option>
        {state.status === 'ready' && state.allowAll && <option value="all">{t('allProperties')}</option>}
        {state.status === 'ready' && options.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}
      </select>
      {message && <p id={`${id}-status`} role="status" className="text-sm text-secondary">{message}</p>}
      {state.status === 'error' && state.onRetry && <button type="button" className="min-h-11 underline text-primary-text" onClick={state.onRetry}>{t('retry')}</button>}
    </div>
  );
}
