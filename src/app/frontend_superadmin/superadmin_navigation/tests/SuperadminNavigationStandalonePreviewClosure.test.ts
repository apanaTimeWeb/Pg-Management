// Static architecture regression source: execution deferred to the host test runner.
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';

const repo = process.cwd();
const role = join(repo, 'src/app/frontend_superadmin');
const harnesses = [
  "superadmin_affiliates/affiliates_partners/tests/harness/SuperadminAffiliatesPartnersPreviewHarness.tsx",
  "superadmin_analytics/analytics_reports/tests/harness/SuperadminAnalyticsReportsPreviewHarness.tsx",
  "superadmin_audit/audit_logs/tests/harness/SuperadminAuditLogsPreviewHarness.tsx",
  "superadmin_backups/backups_recovery/tests/harness/SuperadminBackupsRecoveryPreviewHarness.tsx",
  "superadmin_billing/billing_invoices/tests/harness/SuperadminBillingInvoicesHarness.tsx",
  "superadmin_billing/billing_refunds/tests/harness/SuperadminBillingRefundsHarness.tsx",
  "superadmin_billing/billing_transactions/tests/harness/SuperadminBillingTransactionsPreviewHarness.tsx",
  "superadmin_communication/communication_announcements/tests/harness/SuperadminCommunicationAnnouncementsPreviewHarness.tsx",
  "superadmin_dashboard/dashboard_overview/tests/harness/SuperadminDashboardOverviewPreviewHarness.tsx",
  "superadmin_data_governance/data_governance_duplicates/tests/harness/SuperadminDataGovernanceDuplicatesHarness.tsx",
  "superadmin_data_governance/data_governance_records/tests/harness/SuperadminDataGovernanceRecordsPreviewHarness.tsx",
  "superadmin_feature_flags/feature_flags_controls/tests/harness/SuperadminFeatureFlagsControlsPreviewHarness.tsx",
  "superadmin_infrastructure/infrastructure_health/tests/harness/SuperadminInfrastructureHealthPreviewHarness.tsx",
  "superadmin_integrations/integrations_providers/tests/harness/SuperadminIntegrationsProvidersPreviewHarness.tsx",
  "superadmin_login/login_authentication/tests/harness/SuperadminLoginAuthenticationPreviewHarness.tsx",
  "superadmin_marketing/marketing_leads/tests/harness/SuperadminMarketingLeadsPreviewHarness.tsx",
  "superadmin_master_data/master_data_catalog/tests/harness/SuperadminMasterDataCatalogPreviewHarness.tsx",
  "superadmin_owners/owners_detail/tests/harness/SuperadminOwnersDetailPreviewHarness.tsx",
  "superadmin_owners/owners_directory/tests/harness/SuperadminOwnersDirectoryPreviewHarness.tsx",
  "superadmin_plans/plans_subscriptions/tests/harness/SuperadminPlansSubscriptionsPreviewHarness.tsx",
  "superadmin_profile/profile_account/tests/harness/SuperadminProfileAccountPreviewHarness.tsx",
  "superadmin_properties/properties_onboarding/tests/harness/SuperadminPropertiesOnboardingHarness.tsx",
  "superadmin_properties/properties_portfolio/tests/harness/SuperadminPropertiesPortfolioPreviewHarness.tsx",
  "superadmin_settings/settings_configuration/tests/harness/SuperadminSettingsConfigurationPreviewHarness.tsx",
  "superadmin_tickets/tickets_helpdesk/tests/harness/SuperadminTicketsHelpdeskPreviewHarness.tsx",
  "superadmin_users/users_directory/tests/harness/SuperadminUsersDirectoryPreviewHarness.tsx"
] as const;
const packages = new Set(['react','lucide-react','react-hook-form','@hookform/resolvers/zod','zod']);

function resolveLiteral(specifier: string): string | undefined {
  const base = join(repo, 'src', specifier.slice(2));
  return [base, base+'.ts', base+'.tsx', base+'.d.ts', join(base,'index.ts'), join(base,'index.tsx')]
    .find(path => existsSync(path) && statSync(path).isFile());
}

describe('Superadmin standalone presentation literal dependency closure', () => {
  for (const harness of harnesses) {
    it(harness, () => {
      const capability = resolve(role, harness.split('/tests/harness/')[0]);
      const pending = [join(role,harness)];
      const seen = new Set<string>();
      while (pending.length) {
        const file = pending.pop();
        if (!file || seen.has(file)) continue;
        seen.add(file);
        expect(existsSync(file), file).toBe(true);
        const source = readFileSync(file,'utf8');
        expect(source, file).not.toMatch(/@ts-(?:ignore|nocheck)|\bas\s+any\b|:\s*any\b|\b(?:localStorage|sessionStorage)\b|\bfetch\s*\(/);
        // A lexical check of literal module specifiers, not compiler/type or runtime verification.
        for (const match of source.matchAll(/(?:\bfrom\s+|^\s*import\s+|\b(?:import|require)\s*\(\s*)['"]([^'"\n]+)['"]/gm)) {
          const specifier = match[1];
          if (specifier.startsWith('@/')) {
            const target = resolveLiteral(specifier);
            expect(target, file+' -> '+specifier).toBeDefined();
            if (!target) continue;
            expect(resolve(target).startsWith(capability+sep), file+' -> '+target).toBe(true);
            pending.push(target);
          } else {
            expect(packages.has(specifier), file+' -> '+specifier).toBe(true);
          }
        }
      }
      expect(seen.size).toBeGreaterThan(1);
    });
  }
});
