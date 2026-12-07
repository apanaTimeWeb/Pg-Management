import { describe, expect, it, vi } from 'vitest';
import { parseSuperadminLoginAuthenticationSession } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession';
import { authApi } from '@/app/frontend_superadmin/superadmin_login/login_authentication/api/superadmin_login_authentication.api';

describe('untrusted demonstration identity', () => {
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
