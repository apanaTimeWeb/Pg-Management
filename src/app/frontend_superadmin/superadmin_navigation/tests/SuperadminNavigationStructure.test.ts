// Role-level structural regression: execute from repository root.
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = join(process.cwd(), 'src/app/frontend_superadmin');
const expected = [
  "superadmin_affiliates",
  "superadmin_analytics",
  "superadmin_audit",
  "superadmin_backups",
  "superadmin_billing",
  "superadmin_communication",
  "superadmin_dashboard",
  "superadmin_data_governance",
  "superadmin_feature_flags",
  "superadmin_infrastructure",
  "superadmin_integrations",
  "superadmin_login",
  "superadmin_marketing",
  "superadmin_master_data",
  "superadmin_navigation",
  "superadmin_owners",
  "superadmin_plans",
  "superadmin_profile",
  "superadmin_properties",
  "superadmin_settings",
  "superadmin_tickets",
  "superadmin_users"
] as const;
const files = (dir: string): string[] => readdirSync(dir, {withFileTypes:true}).flatMap(entry => entry.isDirectory() ? files(join(dir,entry.name)) : [join(dir,entry.name)]);
describe('Superadmin canonical role structure', () => {
  it('has exactly 21 feature domains and one navigation shell', () => {
    expect(readdirSync(root,{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name).sort()).toEqual(expected);
  });
  it('resolves static Superadmin absolute imports against physical source paths', () => {
    const missing:string[]=[];
    for(const file of files(root).filter(x=>/\.(ts|tsx)$/.test(x))) {
      const source=readFileSync(file,'utf8');
      for(const match of source.matchAll(/(?:from\s+|import\s+)['"]@\/app\/frontend_superadmin\/([^'"]+)['"]/g)) {
        const target=join(root,match[1] ?? '');
        if(!['','.ts','.tsx','.d.ts','.json','.css'].some(ext=>existsSync(target+ext))) missing.push(file+' -> '+target);
      }
    }
    expect(missing).toEqual([]);
  });
  it('has a canonical initial capability route and route config for each feature domain',()=>{
    for(const dir of ["superadmin_affiliates/affiliates_partners","superadmin_analytics/analytics_reports","superadmin_audit/audit_logs","superadmin_backups/backups_recovery","superadmin_billing/billing_transactions","superadmin_communication/communication_announcements","superadmin_dashboard/dashboard_overview","superadmin_data_governance/data_governance_records","superadmin_feature_flags/feature_flags_controls","superadmin_integrations/integrations_providers","superadmin_login/login_authentication","superadmin_marketing/marketing_leads","superadmin_master_data/master_data_catalog","superadmin_owners/owners_directory","superadmin_properties/properties_portfolio","superadmin_plans/plans_subscriptions","superadmin_profile/profile_account","superadmin_settings/settings_configuration","superadmin_infrastructure/infrastructure_health","superadmin_tickets/tickets_helpdesk","superadmin_users/users_directory"]) {
      const cap=dir.split('/')[1];
      expect(existsSync(join(root,dir,'page.tsx'))).toBe(true);
      expect(existsSync(join(root,dir,'config','superadmin_'+cap+'.url_config.ts'))).toBe(true);
    }
  });
});


it('keeps capability type and constant artifacts canonical without file-wide checking suppressions', () => {
  const roleFiles = files(root).filter(file => /\.tsx?$/.test(file));
  for (const file of roleFiles) {
    const relative = file.slice(root.length + 1).replace(/\\/g, '/');
    const parts = relative.split('/');
    const [domain, capability, category] = parts;
    const name = parts[parts.length - 1] ?? '';
    if (domain && capability && category && domain !== 'superadmin_navigation' && parts.length >= 4) {
      const namespace = 'superadmin_' + capability;
      if (category === 'types') {
        expect(name.startsWith(namespace), relative).toBe(true);
        expect(name, relative).toMatch(/^[a-z0-9_]+\.types\.ts$/);
      }
      if (category === 'constants') {
        expect(name.startsWith(namespace), relative).toBe(true);
        expect(name, relative).toMatch(/^[a-z0-9_]+\.constants\.ts$/);
      }
      if (category === 'utils') expect(name, relative).not.toMatch(/\.constants\.ts$/);
    }
    const source = readFileSync(file, 'utf8');
    expect(source, relative).not.toMatch(/^\s*\/\/\s*@ts-(?:nocheck|ignore)\b/m);
  }
});
