import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { OwnerAuthRequireOwner as OwnerRequireOwner } from '@/app/frontend_owner/owner_auth/owner_auth_components/OwnerAuthRequireOwner';
import { OwnerPropertyProvider } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { OwnerI18nProvider } from '@/app/frontend_owner/OwnerI18n';
import { OwnerNavigationHost } from '@/app/frontend_owner/owner_navigation/owner_navigation_components/OwnerNavigationHost';

export const metadata: Metadata = {
  title: 'Owner Portal | SmartPG',
};

/** Compose existing role guard, shared providers and canonical navigation host in original order. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <OwnerRequireOwner>
      <OwnerI18nProvider>
        <OwnerPropertyProvider>
          <OwnerNavigationHost>
            {children}
          </OwnerNavigationHost>
        </OwnerPropertyProvider>
      </OwnerI18nProvider>
    </OwnerRequireOwner>
  );
}
