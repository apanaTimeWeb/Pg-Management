'use client';

import Link from 'next/link';
import { User, FileText, ShieldCheck, LogOut, History as HistoryIcon, ChevronDown } from 'lucide-react';
import { OWNER_PROFILE_ROUTES } from '@/app/frontend_owner/owner_profile/owner_profile_url_config';
import type { OwnerNavigationProfileMenuProps } from '../owner_navigation_types/OwnerNavigationHeaderTypes';

/** Original desktop avatar and four profile destinations; keep original case and fallback differences. */
export function OwnerNavigationDesktopProfileMenu({ user, isProfileMenuOpen, onProfileMenuChange, onLogout }: OwnerNavigationProfileMenuProps) {
  return (
            <div className="relative ml-2" title="User Profile Menu">
              <button data-testid="owner_navigation-desktop-profile-toggle"
                onClick={() => onProfileMenuChange(!isProfileMenuOpen)}
                className="flex items-center gap-2 bg-card/10 hover:bg-card/20 border border-white/20 rounded-xl pl-2 pr-3 py-1.5 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-[#F5A623] flex items-center justify-center text-white text-xs font-bold">
                  {user?.name?.[0] || 'O'}
                </div>
                <span className="text-sm font-semibold text-white max-w-[100px] truncate">{user?.name || 'Owner'}</span>
                <ChevronDown className="w-4 h-4 text-white/70" />
              </button>

              {isProfileMenuOpen && (
                <>
                  <div data-testid="owner_navigation-desktop-profile-backdrop" className="fixed inset-0 z-10" onClick={() => onProfileMenuChange(false)} />
                  <div className="absolute top-full right-0 mt-2 w-64 bg-card rounded-xl shadow-xl border border-border/50 z-20 py-2 overflow-hidden">
                    <div className="px-4 py-3 border-b border-border/50 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#F5A623] flex items-center justify-center text-white text-lg font-bold">
                        {user?.name?.[0] || 'O'}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-primary">{user?.name || 'Owner'}</p>
                        <p className="text-xs text-[var(--text-disabled)]">{user?.email || 'owner@example.com'}</p>
                      </div>
                    </div>
                    
                    <div className="py-2">
                      <Link data-testid="owner_navigation-desktop-profile-details" href={OWNER_PROFILE_ROUTES.details} onClick={() => onProfileMenuChange(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <User className="w-4 h-4 mr-3 text-gray-400" /> My Profile
                      </Link>
                      <Link data-testid="owner_navigation-desktop-profile-personal" href={OWNER_PROFILE_ROUTES.personal} onClick={() => onProfileMenuChange(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <FileText className="w-4 h-4 mr-3 text-gray-400" /> Personal Information
                      </Link>
                      <Link data-testid="owner_navigation-desktop-profile-security" href={OWNER_PROFILE_ROUTES.security} onClick={() => onProfileMenuChange(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <ShieldCheck className="w-4 h-4 mr-3 text-gray-400" /> Security (2FA/Password)
                      </Link>
                      <Link data-testid="owner_navigation-desktop-profile-sessions" href={OWNER_PROFILE_ROUTES.sessions} onClick={() => onProfileMenuChange(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <HistoryIcon className="w-4 h-4 mr-3 text-gray-400" /> Active Sessions
                      </Link>
                    </div>
                    
                    <div className="border-t border-border/50 py-2">
                      <button data-testid="owner_navigation-desktop-profile-logout" onClick={onLogout} className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium">
                        <LogOut className="w-4 h-4 mr-3" /> Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
  );
}
