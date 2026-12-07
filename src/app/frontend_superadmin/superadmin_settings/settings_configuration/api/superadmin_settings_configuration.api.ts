// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';

export interface PlatformSettings {
  id: string;
  otpEnabled: boolean;
  defaultNightEntryTime: string;
  defaultNoticeDays: number;
  supportPhone: string;
  maintenanceMode: boolean;
  whatsappEnabled: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  isDeleted: boolean;
  [key: string]: unknown;
}

export const settingsApi = {
  getSettings(): PlatformSettings {
    const records = db.getAll<PlatformSettings>('spg_settings');
    if (records.length > 0) {
      return records[0]!;
    }
    // Default SuperadminSettings if not seeded
    const def: PlatformSettings = {
      id: 'set_1',
      otpEnabled: false,
      defaultNightEntryTime: '22:00',
      defaultNoticeDays: 30,
      supportPhone: '+91 9999999999',
      maintenanceMode: false,
      whatsappEnabled: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'system',
      updatedBy: 'system',
      isDeleted: false
    };
    db.insert('spg_settings', def as unknown as import('@/lib/storage/db').BaseEntity);
    return def;
  },
  
  updateSettings(data: Partial<PlatformSettings>) {
    const current = this.getSettings();
    const updated = { ...current, ...data };
    db.update<PlatformSettings>('spg_settings', current.id, updated);
    
    db.insert(STORAGE_KEYS.AUDIT_LOGS, {
      id: createId('aud'),
      action: 'SETTINGS_UPDATED',
      actorId: 'superadmin',
      targetId: 'platform',
      details: 'Platform SuperadminSettings were updated',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'superadmin',
      updatedBy: 'superadmin',
      isDeleted: false
    });
    
    return updated;
  },

  // A browser-wide export can expose credentials, session data and other tenants.
  // Until a server-authorized, scoped and redacted backup contract exists, fail closed.
  exportDatabase(): string {
    throw new Error('Database export is unavailable: verified backup authorization is required.');
  },

  importDatabase(_jsonData: string): boolean {
    // Never parse, delete or overwrite browser business/session data here.
    return false;
  }
};
