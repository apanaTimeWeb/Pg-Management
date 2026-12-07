import { describe, expect, it, vi } from 'vitest';
import { parseSuperadminLoginAuthenticationSession, setSession, clearSession, getSession, getSessionSnapshot, subscribeToSessionChanges } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession';
import { db } from '@/lib/storage/db';
import { authApi } from '@/app/frontend_superadmin/superadmin_login/login_authentication/api/superadmin_login_authentication.api';

describe('untrusted demonstration identity', () => {
  it('rejects a foreign expected role before reading credentials', () => {
    const read = vi.spyOn(db, 'getAll');
    const write = vi.spyOn(Storage.prototype, 'setItem');
    try {
      expect(() => authApi.login({email:'demo@example.test',password:'preview',expectedRole:'owner'})).toThrow('Invalid demonstration role.');
      expect(read).not.toHaveBeenCalled(); expect(write).not.toHaveBeenCalled();
    } finally { read.mockRestore(); write.mockRestore(); }
  });
  it('rejects malformed credentials before reading or writing storage', () => {
    const read = vi.spyOn(db, 'getAll');
    const write = vi.spyOn(Storage.prototype, 'setItem');
    try {
      for (const input of [null, {}, {email:'invalid',password:'preview'}, {email:'demo@example.test',password:42}]) {
        expect(() => Reflect.apply(authApi.login, authApi, [input])).toThrow('Invalid demonstration credentials.');
      }
      expect(read).not.toHaveBeenCalled();
      expect(write).not.toHaveBeenCalled();
    } finally { read.mockRestore(); write.mockRestore(); }
  });
  it('does not accept a foreign role when expectedRole is omitted', () => {
    const read = vi.spyOn(db, 'getAll').mockReturnValue([{id:'owner',role:'owner',name:'Demo',email:'demo@example.test',password:'preview',status:'Active',createdAt:'2026-01-01',updatedAt:'2026-01-01'}]);
    const write = vi.spyOn(Storage.prototype, 'setItem');
    try {
      expect(() => authApi.login({email:'demo@example.test',password:'preview'})).toThrow('User not found or inactive');
      expect(write).not.toHaveBeenCalled();
    } finally { read.mockRestore(); write.mockRestore(); }
  });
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
  it('does not persist tenant assignment claims in a Superadmin demonstration session', () => {
    const previous = window.localStorage.getItem('spg_current_session');
    try {
      setSession({ id:'demo', role:'superadmin', name:'Demo', email:'demo@example.test', ownerId:'owner', propertyId:'property', assignedPropertyIds:['property'], linkedStudentId:'student', mustChangePassword:true });
      const session = getSession();
      expect(session).toMatchObject({id:'demo',role:'superadmin',mustChangePassword:true});
      expect(session).not.toHaveProperty('ownerId');
      expect(session).not.toHaveProperty('propertyId');
      expect(session).not.toHaveProperty('assignedPropertyIds');
      expect(session).not.toHaveProperty('linkedStudentId');
    } finally {
      if (previous === null) window.localStorage.removeItem('spg_current_session');
      else window.localStorage.setItem('spg_current_session', previous);
    }
  });
  it('also projects historical stored Superadmin identities to display fields only', () => {
    const session = parseSuperadminLoginAuthenticationSession(JSON.stringify({ id:'old', role:'superadmin', name:'Demo', email:'demo@example.test', ownerId:'owner', propertyId:'property', assignedPropertyIds:['property'], linkedStudentId:'student', password:'example' }));
    expect(session).toMatchObject({id:'old',role:'superadmin'});
    for (const field of ['ownerId','propertyId','assignedPropertyIds','linkedStudentId','password']) expect(session).not.toHaveProperty(field);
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


it('does not read or write legacy authentication storage in production', () => {
  vi.stubEnv('NODE_ENV','production');
  const read = vi.spyOn(db,'getAll');
  const storageRead = vi.spyOn(Storage.prototype,'getItem');
  const write = vi.spyOn(Storage.prototype,'setItem');
  try {
    expect(() => authApi.login({email:'demo@example.test',password:'preview'})).toThrow('Local demonstration sign-in is unavailable.');
    expect(() => setSession({id:'demo',role:'superadmin',name:'Demo',email:'demo@example.test'})).toThrow('Local demonstration sign-in is unavailable.');
    expect(getSessionSnapshot()).toBeNull();
    expect(authApi.currentUser()).toBeNull();
    expect(read).not.toHaveBeenCalled(); expect(storageRead).not.toHaveBeenCalled(); expect(write).not.toHaveBeenCalled();
  } finally { read.mockRestore(); storageRead.mockRestore(); write.mockRestore(); vi.unstubAllEnvs(); }
});
it('rejects ambiguous normalized active identities before session storage is written', () => {
  const record = {id:'demo',role:'superadmin',name:'Demo',email:'demo@example.test',password:'preview',status:'Active',createdAt:'2026-01-01',updatedAt:'2026-01-01'};
  const read = vi.spyOn(db,'getAll').mockReturnValue([record,{...record,id:'other',email:' DEMO@example.test '}]);
  const write = vi.spyOn(Storage.prototype,'setItem');
  try { expect(() => authApi.login({email:'demo@example.test',password:'preview'})).toThrow('Ambiguous demonstration identity.'); expect(write).not.toHaveBeenCalled(); }
  finally { read.mockRestore(); write.mockRestore(); }
});
it('refuses foreign session writes and whitespace-only stored identity fields', () => {
  const write = vi.spyOn(Storage.prototype,'setItem');
  try {
    expect(() => setSession({id:'demo',role:'owner',name:'Demo',email:'demo@example.test'})).toThrow('Invalid demonstration session.');
    const identity = {id:'demo',role:'superadmin',name:'Demo',email:'demo@example.test'};
    for (const field of ['id','name','email']) expect(parseSuperadminLoginAuthenticationSession(JSON.stringify({...identity,[field]:'  '}))).toBeNull();
    expect(write).not.toHaveBeenCalled();
  } finally { write.mockRestore(); }
});
it('exposes only the validated display snapshot rather than raw stored claims', () => {
  const key = 'spg_current_session';
  const previous = window.localStorage.getItem(key);
  try {
    window.localStorage.setItem(key,JSON.stringify({id:'demo',role:'superadmin',name:'Demo',email:'demo@example.test',password:'preview-only',ownerId:'foreign'}));
    const snapshot = getSessionSnapshot();
    expect(snapshot).not.toBeNull();
    expect(JSON.parse(snapshot!)).toEqual({id:'demo',role:'superadmin',name:'Demo',email:'demo@example.test'});
  } finally { if (previous === null) window.localStorage.removeItem(key); else window.localStorage.setItem(key,previous); }
});

it('rejects malformed collection envelopes and duplicate identities before session writes', () => {
  const record = {id:'demo',role:'superadmin',name:'Demo',email:'demo@example.test',password:'preview',status:'Active',createdAt:'2026-01-01',updatedAt:'2026-01-01'};
  const read = vi.spyOn(db,'getAll');
  const write = vi.spyOn(Storage.prototype,'setItem');
  try {
    read.mockReturnValue([{...record,isDeleted:'false'}] as unknown as Parameters<typeof read.mockReturnValue>[0]);
    expect(() => authApi.login({email:'demo@example.test',password:'preview'})).toThrow('Invalid local demonstration user collection.');
    read.mockReturnValue([record,{...record,email:'other@example.test'}]);
    expect(() => authApi.login({email:'demo@example.test',password:'preview'})).toThrow('Ambiguous demonstration identity.');
    expect(write).not.toHaveBeenCalled();
  } finally { read.mockRestore(); write.mockRestore(); }
});
