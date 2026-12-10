'use client';

import { OwnerReportsBusinessIntelligenceMain } from '@/app/frontend_owner/owner_reports/reports_business_intelligence/owner_reports_business_intelligence_components/OwnerReportsBusinessIntelligenceMain';

/** Compatibility adapter only; canonical BI owns business code. Retain until target-branch consumer absence is verified. */
export function OwnerReportsMain() { return <OwnerReportsBusinessIntelligenceMain />; }
