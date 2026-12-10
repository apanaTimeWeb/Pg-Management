'use client';

import Link from 'next/link';
import { User, FileText, ShieldCheck, LogOut } from 'lucide-react';
import { OWNER_PROFILE_ROUTES } from '@/app/frontend_owner/owner_profile/owner_profile_url_config';
import type { OwnerNavigationProfileMenuProps } from '../owner_navigation_types/OwnerNavigationHeaderTypes';

/** Original mobile avatar and three profile destinations; shared open state remains in role host. */
export function OwnerNavigationMobileProfileMenu({ user, isProfileMenuOpen, onProfileMenuChange, onLogout }: OwnerNavigationProfileMenuProps) {
  return (
    <>
          <button data-testid="owner_navigation-mobile-profile-toggle"
            onClick={() => onProfileMenuChange(!isProfileMenuOpen)}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F5A623] text-white font-bold text-sm shadow-md focus:outline-none ring-2 ring-transparent focus:ring-white/50 active:scale-95 transition-transform"
          >
            {user?.name?.[0]?.toUpperCase() || 'O'}
          </button>

          {/* Mobile Profile Dropdown */}
          {isProfileMenuOpen && (
            <>
              <div data-testid="owner_navigation-mobile-profile-backdrop" className="fixed inset-0 z-40" onClick={() => onProfileMenuChange(false)}></div>
              <div className="absolute right-0 top-full mt-3 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden py-1 animate-in slide-in-from-top-2 fade-in duration-200">
                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F5A623] flex items-center justify-center text-white text-lg font-bold">
                    {user?.name?.[0]?.toUpperCase() || 'O'}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.name || 'Owner'}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email || 'owner@example.com'}</p>
                  </div>
                </div>
                
                <div className="py-2">
                  <Link data-testid="owner_navigation-mobile-profile-details" href={OWNER_PROFILE_ROUTES.details} onClick={() => onProfileMenuChange(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold transition-colors">
                    <User className="w-4 h-4 mr-3 text-gray-400 dark:text-gray-500" /> My Profile
                  </Link>
                  <Link data-testid="owner_navigation-mobile-profile-personal" href={OWNER_PROFILE_ROUTES.personal} onClick={() => onProfileMenuChange(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold transition-colors">
                    <FileText className="w-4 h-4 mr-3 text-gray-400 dark:text-gray-500" /> Personal Information
                  </Link>
                  <Link data-testid="owner_navigation-mobile-profile-security" href={OWNER_PROFILE_ROUTES.security} onClick={() => onProfileMenuChange(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold transition-colors">
                    <ShieldCheck className="w-4 h-4 mr-3 text-gray-400 dark:text-gray-500" /> Security Settings
                  </Link>
                </div>
                
                <div className="border-t border-gray-200 dark:border-gray-700 py-1.5 bg-gray-50 dark:bg-gray-900/30">
                  <button data-testid="owner_navigation-mobile-profile-logout" onClick={onLogout} className="flex items-center w-full px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 hover:text-red-700 dark:hover:text-red-300 font-bold transition-colors">
                    <LogOut className="w-4 h-4 mr-3" /> Logout
                  </button>
                </div>
              </div>
            </>
          )}
    </>
  );
}
