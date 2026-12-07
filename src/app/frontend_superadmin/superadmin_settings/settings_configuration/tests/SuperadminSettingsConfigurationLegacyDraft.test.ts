import { describe, expect, it } from 'vitest';
import { superadminSettingsConfigurationLegacyDraftSchema as schema } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/schemas/superadmin_settings_configuration_legacy_draft.schemas';

describe('existing local draft constraints', () => {
  it('accepts source-valid fields and rejects invalid input', () => {
    const valid={otpEnabled:false,defaultNightEntryTime:'22:00',defaultNoticeDays:30,supportPhone:'',maintenanceMode:false,whatsappEnabled:false};
    expect(schema.safeParse(valid).success).toBe(true);
    expect(schema.safeParse({...valid,defaultNightEntryTime:'24:00'}).success).toBe(false);
    expect(schema.safeParse({...valid,defaultNoticeDays:-1}).success).toBe(false);
  });
});
