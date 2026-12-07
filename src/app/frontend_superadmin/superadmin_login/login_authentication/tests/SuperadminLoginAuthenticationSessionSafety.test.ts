import { describe, expect, it, vi } from 'vitest';
import { parseSuperadminLoginAuthenticationSession, setSession, clearSession, getSession, subscribeToSessionChanges } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession';
import { authApi } from '@/app/frontend_superadmin/superadmin_login/login_authentication/api/superadmin_login_authentication.api';

describe('untrusted demonstration identity', () => {
  it('notifies same-tab changes and relevant cross-tab storage changes, and unsubscribes', () => {
    const previous = window.localStorage.getItem('spg_current_session');
    const listener = vi.fn();
    const unsubscribe = subscribeToSessionChanges(listener);
    try {
      setSession({ id:'demo', role:'superadmin', name:'Demo', email:'demo@example.test' });
      expect(getSession()?.id).toBe('demo');
      expect(listener).toHaveBeenCalledTimes(1);
      window.dispatchEvent(new StorageEvent('storage', { key:'unrelated' }));
      expect(listener).toHaveBeenCalledTimes(1);
      window.dispatchEvent(new StorageEvent('storage', { key:'spg_current_session' }));
      window.dispatchEvent(new StorageEvent('storage', { key:null }));
      expect(listener).toHaveBeenCalledTimes(3);
      clearSession();
      expect(getSession()).toBeNull();
      expect(listener).toHaveBeenCalledTimes(4);
      unsubscribe();
      window.dispatchEvent(new Event('focus'));
      expect(listener).toHaveBeenCalledTimes(4);
    } finally {
      unsubscribe();
      if (previous === null) window.localStorage.removeItem('spg_current_session');
      else window.localStorage.setItem('spg_current_session', previous);
    }
  });
  it('rejects malformed and incomplete identities', () => {
    for (const raw of ['{', 'null', '[]', '{"role":"superadmin"}', '{"id":"1","name":"Demo","email":"demo@example.test","role":"superadmin","mustChangePassword":"false"}']) {
      expect(parseSuperadminLoginAuthenticationSession(raw)).toBeNull();
    }
  });
  it('retains the source legacy tenant normalization and strips unknown fields', () => {
    const parsed = parseSuperadminLoginAuthenticationSession(JSON.stringify({ id:'1', name:'Demo', email:'demo@example.test', role:'tenant', password:'not-a-real-password' }));
    expect(parsed?.role).toBe('student');
    expect(parsed).not.toHaveProperty('password');
  });
  it('does not write a password to local storage', () => {
    const write = vi.spyOn(Storage.prototype, 'setItem');
    try { expect(() => authApi.changePassword('demo', 'not-a-real-password')).toThrow(/verified server service/); expect(write).not.toHaveBeenCalled(); }
    finally { write.mockRestore(); }
  });
});
