// RESPONSIBILITY: Renders the SuperadminOwnersDetailHeader component.
import React from 'react';
import { SUPERADMIN_OWNERS_DETAIL_ROUTES } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/config/superadmin_owners_detail.url_config';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

import type { Owner360Data } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/types/superadmin_owners_detail.types';

export const SuperadminOwnersDetailHeader: React.FC<{ data: Owner360Data; backLink?: React.ReactNode }> = ({ data, backLink }) => {
  const { owner, user, subscription } = data;
  
  return (
    <>
      <div className="flex items-center gap-4 border-b border pb-4">
        {backLink ?? <a aria-label="Back to owners" href={SUPERADMIN_OWNERS_DETAIL_ROUTES.back} className="p-2 hover:bg-card rounded-md motion-safe:transition-colors border border-transparent hover:border focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
          <ArrowLeft className="w-5 h-5 text-text-secondary" />
        </a>}
        <div>
          <h1 className="text-[22px] font-bold text-text-primary">{owner.businessName}</h1>
          <p className="text-text-secondary text-sm">{owner.name} • {owner.city} • Joined {new Date(owner.createdAt).toLocaleDateString('en-IN')}</p>
        </div>
        <div className="ml-auto flex gap-3">
          <span className={`px-3 py-1 rounded-[var(--radius-full,999px)] text-[11px] font-semibold border ${
            user?.status === 'Active' ? 'bg-success-bg text-success border-success' : 'bg-danger-bg text-danger border-danger'
          }`}>
            {(user?.status || 'UNKNOWN').toUpperCase()}
          </span>
          <span className="px-3 py-1 bg-primary-subtle text-primary border border-primary rounded-[var(--radius-full,999px)] text-[11px] font-semibold capitalize">
            {subscription?.planId ?? 'Plan unavailable'} Plan
          </span>
        </div>
      </div>

      <div className="bg-warning-bg border border-warning p-4 rounded-lg flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <div>
          <div className="font-bold text-primary text-sm">CRITICAL: SuperAdmin does NOT create properties here.</div>
          <div className="text-text-secondary text-xs mt-1">PGs owner khud create karega apni dashboard se. You can only monitor their usage and manage their account.</div>
        </div>
      </div>
    </>
  );
};
