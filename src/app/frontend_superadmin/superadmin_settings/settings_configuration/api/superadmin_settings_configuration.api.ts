import { superadminSettingsConfigurationStoredRowsSchema, superadminSettingsConfigurationStoredRecordSchema } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/schemas/superadmin_settings_configuration_stored_record.schemas';
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';
import { superadminSettingsConfigurationLegacyDraftSchema } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/schemas/superadmin_settings_configuration_legacy_draft.schemas';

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

// Existing legacy key is absent from the shared key registry; do not modify another scope.
const SETTINGS_STORAGE_KEY = 'spg_settings';

export class SuperadminSettingsLocalAuditWriteError extends Error {
  constructor(readonly updated: PlatformSettings) {
    super('Local settings were saved, but the demonstration audit entry could not be recorded.');
    this.name = 'SuperadminSettingsLocalAuditWriteError';
  }
}

// Development/test compatibility only. No browser business storage in production or server rendering.
function assertSettingsDemoStorageAvailable(): void {
  if ((process.env.NODE_ENV !== 'development' && process.env.NODE_ENV !== 'test') || typeof window === 'undefined') {
    throw new Error('Local demonstration storage is unavailable. A verified server service is required.');
  }
}

/** Validate local records before exposing them or selecting a mutation target. */
function readStoredRecord(value: unknown): PlatformSettings {
  const parsed = superadminSettingsConfigurationStoredRecordSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid local demonstration record.');
  return parsed.data;
}

function readStoredRows(value: unknown) {
  const parsed = superadminSettingsConfigurationStoredRowsSchema.safeParse(value);
  if (!parsed.success) throw new Error('Invalid or duplicate local demonstration records.');
  return parsed.data;
}

export const settingsApi = {
  getSettings(): PlatformSettings {
    assertSettingsDemoStorageAvailable();
    const records = readStoredRows(db.getAll<PlatformSettings>(SETTINGS_STORAGE_KEY));
    const active = records.filter(record => !record.isDeleted);
    if (active.length > 1) throw new Error('Ambiguous local settings singleton.');
    const first = active[0];
    if (first) return readStoredRecord(first);
    // Never resurrect a deleted singleton by seeding another record with the same ID.
    if (records.length > 0) throw new Error('Settings record not found.');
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
    db.insert(SETTINGS_STORAGE_KEY, def);
    return def;
  },
  
  updateSettings(data: Partial<PlatformSettings>) {
    assertSettingsDemoStorageAvailable();
    const parsed = superadminSettingsConfigurationLegacyDraftSchema.partial().strict().safeParse(data);
    if (!parsed.success || Object.keys(parsed.data).length === 0 || Object.values(parsed.data).some(value => value === undefined)) throw new Error('Invalid local settings update.');
    const current = this.getSettings();
    const updated = db.update<PlatformSettings>(SETTINGS_STORAGE_KEY, current.id, parsed.data);
    if (!updated) throw new Error('Settings record not found.');
    
    // Separate storage keys are not transactional. Report partial persistence explicitly.
    try {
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
    } catch {
      throw new SuperadminSettingsLocalAuditWriteError(updated);
    }
    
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
