'use client';

import { useOwnerProfileDetails } from '../owner_profile_details_hooks/useOwnerProfileDetails';
import type { OwnerProfileDetailsProps } from '../owner_profile_details_types/OwnerProfileDetailsTypes';
import { OwnerProfileDetailsHeader } from './OwnerProfileDetailsHeader';
import { OwnerProfileDetailsTabs } from './OwnerProfileDetailsTabs';
import { OwnerProfileDetailsPersonal } from './OwnerProfileDetailsPersonal';
import { OwnerProfileDetailsSecurity } from './OwnerProfileDetailsSecurity';
import { OwnerProfileDetailsSessions } from './OwnerProfileDetailsSessions';
import { OwnerProfileDetailsPlaceholder } from './OwnerProfileDetailsPlaceholder';

/** Compose original profile tabs without integrating account or security services. */
export default function OwnerProfileDetailsMain({ initialTab = 'personal' }: OwnerProfileDetailsProps) {
  const { activeTab, setActiveTab } = useOwnerProfileDetails(initialTab);
  return (
    <div className="w-full space-y-6">
      <OwnerProfileDetailsHeader />
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <OwnerProfileDetailsTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="lg:col-span-3">
          <div className="bg-card rounded-2xl shadow-sm border border-border/50 min-h-[500px]">
            {activeTab === 'personal' && <OwnerProfileDetailsPersonal />}
            {activeTab === 'security' && <OwnerProfileDetailsSecurity />}
            {activeTab === 'sessions' && <OwnerProfileDetailsSessions />}
            {['pg_info', 'contact', 'notifications'].includes(activeTab) && <OwnerProfileDetailsPlaceholder activeTab={activeTab} />}
          </div>
        </div>
      </div>
    </div>
  );
}
