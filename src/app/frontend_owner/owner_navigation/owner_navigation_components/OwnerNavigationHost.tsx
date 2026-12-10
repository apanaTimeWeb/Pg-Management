// @ts-nocheck
'use client';

/** Canonical Owner navigation shell; consume existing role providers and authentication callbacks. */

import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

import { getSession, clearSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { useOwnerI18n } from '@/app/frontend_owner/OwnerI18n';
import { OwnerAuthForcePasswordChangeModal as OwnerForcePasswordChangeModal } from '@/app/frontend_owner/owner_auth/owner_auth_components/OwnerAuthForcePasswordChangeModal';
import { LogoutModal } from '@/components/ui/LogoutModal';

import { OwnerNavigationMobileHeader } from '@/app/frontend_owner/owner_navigation/owner_navigation_components/OwnerNavigationMobileHeader';
import { OwnerNavigationDesktopHeader } from '@/app/frontend_owner/owner_navigation/owner_navigation_components/OwnerNavigationDesktopHeader';
import { OwnerNavigationSidebar } from '@/app/frontend_owner/owner_navigation/owner_navigation_components/OwnerNavigationSidebar';

export function OwnerNavigationHost({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = typeof window !== 'undefined' ? getSession() : null;
  const { properties, selectedPropertyId, setSelectedPropertyId } = useOwnerPropertyContext();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isPropertyMenuOpen, setIsPropertyMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const { lang, setLang, t } = useOwnerI18n();
  const [forcePasswordChange, setForcePasswordChange] = useState(user?.mustChangePassword || false);

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsProfileMenuOpen(false);
    setIsLogoutModalOpen(true);
  };

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    clearSession();
    router.push('/');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row" style={{ background: 'var(--bg-page)' }}>
      <OwnerForcePasswordChangeModal 
        user={user} 
        onSuccess={() => setForcePasswordChange(false)} 
      />
      
      {/* Mobile Header */}
      <OwnerNavigationMobileHeader user={user} isProfileMenuOpen={isProfileMenuOpen} onProfileMenuChange={setIsProfileMenuOpen} onLogout={handleLogout} onOpenSidebar={() => setIsMobileMenuOpen(true)} />

      <OwnerNavigationSidebar pathname={pathname} isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Desktop Header */}
        <OwnerNavigationDesktopHeader user={user} isProfileMenuOpen={isProfileMenuOpen} onProfileMenuChange={setIsProfileMenuOpen} onLogout={handleLogout} properties={properties} selectedPropertyId={selectedPropertyId} isPropertyMenuOpen={isPropertyMenuOpen} onPropertyMenuChange={setIsPropertyMenuOpen} onSelectProperty={setSelectedPropertyId} />
        
        <div className="flex-1 p-4 md:p-6 overflow-x-hidden overflow-y-auto" style={{ color: 'var(--text-primary)' }}>
          {children}
        </div>
      </main>

      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </div>
  );
}
