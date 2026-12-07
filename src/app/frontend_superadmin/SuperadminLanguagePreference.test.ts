import { describe, expect, it, vi } from 'vitest';
import { readSuperadminLanguage, writeSuperadminLanguage } from '@/app/frontend_superadmin/SuperadminLanguagePreference';

describe('Superadmin language preference', () => {
  it('reads only existing supported language values', () => {
    const read = vi.spyOn(Storage.prototype, 'getItem').mockReturnValue('invalid');
    try {
      expect(readSuperadminLanguage()).toBeNull();
      read.mockReturnValue('hi');
      expect(readSuperadminLanguage()).toBe('hi');
    } finally { read.mockRestore(); }
  });
  it('fails without throwing when storage is unavailable', () => {
    const read = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('unavailable'); });
    const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('unavailable'); });
    try {
      expect(readSuperadminLanguage()).toBeNull();
      expect(writeSuperadminLanguage('hi')).toBe(false);
    } finally { read.mockRestore(); write.mockRestore(); }
  });
});
