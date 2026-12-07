import { describe,expect,it } from 'vitest';
import { existsSync,readdirSync,readFileSync } from 'node:fs';
import { join } from 'node:path';
const role=join(process.cwd(),'src/app/frontend_superadmin');
const capabilities=[
  "superadmin_affiliates/affiliates_partners",
  "superadmin_analytics/analytics_reports",
  "superadmin_audit/audit_logs",
  "superadmin_backups/backups_recovery",
  "superadmin_billing/billing_invoices",
  "superadmin_billing/billing_refunds",
  "superadmin_billing/billing_transactions",
  "superadmin_communication/communication_announcements",
  "superadmin_dashboard/dashboard_overview",
  "superadmin_data_governance/data_governance_duplicates",
  "superadmin_data_governance/data_governance_records",
  "superadmin_feature_flags/feature_flags_controls",
  "superadmin_infrastructure/infrastructure_health",
  "superadmin_integrations/integrations_providers",
  "superadmin_login/login_authentication",
  "superadmin_marketing/marketing_leads",
  "superadmin_master_data/master_data_catalog",
  "superadmin_owners/owners_detail",
  "superadmin_owners/owners_directory",
  "superadmin_plans/plans_subscriptions",
  "superadmin_profile/profile_account",
  "superadmin_properties/properties_onboarding",
  "superadmin_properties/properties_portfolio",
  "superadmin_settings/settings_configuration",
  "superadmin_tickets/tickets_helpdesk",
  "superadmin_users/users_directory"
] as const;
const extracted=[
  "superadmin_billing/billing_invoices",
  "superadmin_billing/billing_refunds",
  "superadmin_data_governance/data_governance_duplicates",
  "superadmin_properties/properties_onboarding"
] as const;
const businessCategories = ['components','hooks','api','state','types','schemas','constants','utils'] as const;
function countBusinessFiles(dir: string): number {
  if (!existsSync(dir)) return 0;
  return readdirSync(dir,{withFileTypes:true}).reduce((sum,entry) => sum + (entry.isDirectory()
    ? countBusinessFiles(join(dir,entry.name))
    : /\.tsx?$/.test(entry.name) && !entry.name.endsWith('.d.ts') ? 1 : 0),0);
}
describe('Phase 2 provisional capability placement',()=>{
  it('preserves 22 root folders and the 26 recorded capability folders',()=>{
    const roots=readdirSync(role,{withFileTypes:true}).filter(x=>x.isDirectory());
    expect(roots).toHaveLength(22);
    const actual=roots.filter(x=>x.name!=='superadmin_navigation').flatMap(x=>readdirSync(join(role,x.name),{withFileTypes:true}).filter(y=>y.isDirectory()).map(y=>x.name+'/'+y.name)).sort();
    expect(actual).toEqual([...capabilities].sort());
  });
  it('keeps all 26 candidates within the source-count band with physical route, docs and preview artifacts', () => {
    for (const folder of capabilities) {
      const name = folder.split('/')[1];
      const base = join(role,folder);
      const route = name === 'owners_detail' ? join(base,'[id]','page.tsx') : join(base,'page.tsx');
      expect(existsSync(route), folder).toBe(true);
      const count = businessCategories.reduce((sum,category) => sum + countBusinessFiles(join(base,category)),0);
      expect(count,folder).toBeGreaterThanOrEqual(5);
      expect(count,folder).toBeLessThanOrEqual(20);
      expect(existsSync(join(base,'config','superadmin_'+name+'.url_config.ts')),folder).toBe(true);
      expect(existsSync(join(base,'contracts','host-stubs.d.ts')),folder).toBe(true);
      for (const kind of ['features','forbidden','theme_contract']) expect(existsSync(join(base,'superadmin_'+name+'_'+kind+'.md')),folder).toBe(true);
      const harness = join(base,'tests','harness');
      expect(existsSync(harness),folder).toBe(true);
      expect(readdirSync(harness).filter(file=>/Harness\.tsx$/.test(file)),folder).toHaveLength(1);
    }
  });
  it('has physical route, route config and documentation trio for each extracted boundary',()=>{
    for(const folder of extracted){const name=folder.split('/')[1];expect(existsSync(join(role,folder,'page.tsx'))).toBe(true);expect(existsSync(join(role,folder,'config','superadmin_'+name+'.url_config.ts'))).toBe(true);for(const kind of ['features','forbidden','theme_contract'])expect(existsSync(join(role,folder,'superadmin_'+name+'_'+kind+'.md'))).toBe(true);}
  });
});

it('has paired English and Hindi locale seeds in each owning capability', () => {
  for (const folder of capabilities) {
    const namespace = 'superadmin_'+folder.split('/')[1];
    const path = join(role,folder,'locales');
    const en: unknown = JSON.parse(readFileSync(join(path,namespace+'_en.json'),'utf8'));
    const hi: unknown = JSON.parse(readFileSync(join(path,namespace+'_hi.json'),'utf8'));
    function messages(value: unknown): Record<string,unknown> {
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid locale catalog');
      const namespaces = value as Record<string,unknown>;
      expect(Object.keys(namespaces)).toEqual([namespace]);
      const catalog = namespaces[namespace];
      if (!catalog || typeof catalog !== 'object' || Array.isArray(catalog)) throw new Error('Invalid locale namespace');
      return catalog as Record<string,unknown>;
    }
    const a = messages(en), b = messages(hi);
    expect(Object.keys(a).sort(),namespace).toEqual(Object.keys(b).sort());
    expect(Object.keys(a).length,namespace).toBeGreaterThan(0);
    for (const value of [...Object.values(a),...Object.values(b)]) expect(typeof value === 'string' && value.trim().length > 0).toBe(true);
  }
});
