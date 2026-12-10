// @ts-nocheck
'use client';

// RESPONSIBILITY: Renders the OwnerLayout component. Receives data via props/hooks.

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Building2, Settings, LogOut, Building, Menu, MessageSquare, Search, Plus, User, ShieldCheck, FileText, History as HistoryIcon, ChevronDown, Check } from 'lucide-react';

import { getSession, clearSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { useOwnerI18n } from '@/app/frontend_owner/OwnerI18n';
import { OwnerForcePasswordChangeModal } from '@/app/frontend_owner/owner_components/OwnerForcePasswordChangeModal';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LogoutModal } from '@/components/ui/LogoutModal';
import type { DictKey } from '@/app/frontend_owner/OwnerI18n';

import { OWNER_PROFILE_ROUTES } from '@/app/frontend_owner/owner_profile/owner_profile_url_config';
import { OwnerNavigationSidebar } from '@/app/frontend_owner/owner_navigation/owner_navigation_components/OwnerNavigationSidebar';
import { OwnerNavigationNotificationBell } from '@/app/frontend_owner/owner_navigation/owner_navigation_components/OwnerNavigationNotificationBell';

export function OwnerLayout({ children }: { children: React.ReactNode }) {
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
      <div
        className="md:hidden flex items-center justify-between p-3 shrink-0 sticky top-0 z-50 shadow-md"
        style={{ background: 'linear-gradient(135deg, #1A3A5C 0%, #2D7D9A 100%)' }}
      >
        <div className="flex items-center gap-2">
          <button onClick={() => setIsMobileMenuOpen(true)} className="text-white p-1.5 hover:bg-white/20 rounded-lg transition-colors focus:outline-none active:bg-white/30">
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-1.5 font-bold text-white">
            <Building className="text-[#F5A623] w-5 h-5" />
            <span className="text-lg">Smart<span style={{ color: '#F5A623' }}>PG</span></span>
          </div>
        </div>
        <div className="flex items-center gap-3 relative">
          <ThemeToggle />
          
          <button 
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F5A623] text-white font-bold text-sm shadow-md focus:outline-none ring-2 ring-transparent focus:ring-white/50 active:scale-95 transition-transform"
          >
            {user?.name?.[0]?.toUpperCase() || 'O'}
          </button>

          {/* Mobile Profile Dropdown */}
          {isProfileMenuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)}></div>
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
                  <Link href={OWNER_PROFILE_ROUTES.details} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold transition-colors">
                    <User className="w-4 h-4 mr-3 text-gray-400 dark:text-gray-500" /> My Profile
                  </Link>
                  <Link href={OWNER_PROFILE_ROUTES.personal} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold transition-colors">
                    <FileText className="w-4 h-4 mr-3 text-gray-400 dark:text-gray-500" /> Personal Information
                  </Link>
                  <Link href={OWNER_PROFILE_ROUTES.security} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/30 font-semibold transition-colors">
                    <ShieldCheck className="w-4 h-4 mr-3 text-gray-400 dark:text-gray-500" /> Security Settings
                  </Link>
                </div>
                
                <div className="border-t border-gray-200 dark:border-gray-700 py-1.5 bg-gray-50 dark:bg-gray-900/30">
                  <button onClick={handleLogout} className="flex items-center w-full px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 hover:text-red-700 dark:hover:text-red-300 font-bold transition-colors">
                    <LogOut className="w-4 h-4 mr-3" /> Logout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <OwnerNavigationSidebar pathname={pathname} isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Desktop Header */}
        <header
          className="hidden md:flex h-16 items-center px-6 justify-between shrink-0 sticky top-0 z-20 shadow-md"
          style={{ background: 'linear-gradient(135deg, #1A3A5C 0%, #2D7D9A 100%)' }}
        >
          {/* Left Side: Property Selector & Search */}
          <div className="flex items-center gap-4 flex-1">
            {/* Property Selector */}
            <div className="relative" title="Select Property">
              <button 
                onClick={() => setIsPropertyMenuOpen(!isPropertyMenuOpen)}
                className="flex items-center gap-2 bg-card/10 hover:bg-card/20 border border-white/20 rounded-xl px-3 py-2 transition-colors"
              >
                <Building2 className="w-4 h-4 text-[#F5A623]" />
                <span className="text-sm font-semibold text-white truncate max-w-[150px]">
                  {selectedPropertyId === 'all' ? 'My Properties' : properties.find(p => p.id === selectedPropertyId)?.name || 'My Properties'}
                </span>
                <ChevronDown className="w-4 h-4 text-white/70" />
              </button>
              
              {isPropertyMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsPropertyMenuOpen(false)} />
                  <div className="absolute top-full left-0 mt-2 w-56 bg-card rounded-xl shadow-xl border border-border/50 z-20 py-2 overflow-hidden">
                    <div className="px-3 pb-2 mb-2 border-b border-border/50">
                      <p className="text-xs font-bold text-gray-400 uppercase">Select Property</p>
                    </div>
                    <button
                      onClick={() => { setSelectedPropertyId('all'); setIsPropertyMenuOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-secondary hover:bg-page flex items-center justify-between"
                    >
                      My Properties (All)
                      {selectedPropertyId === 'all' && <Check className="w-4 h-4 text-blue-600" />}
                    </button>
                    {properties.map(p => (
                      <button
                        key={p.id}
                        onClick={() => { setSelectedPropertyId(p.id); setIsPropertyMenuOpen(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-secondary hover:bg-page flex items-center justify-between"
                      >
                        {p.name}
                        {selectedPropertyId === p.id && <Check className="w-4 h-4 text-blue-600" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Global Search */}
            <div className="relative max-w-md w-full ml-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-white/50" />
              </div>
              <input
                type="text"
                placeholder="Global Search..."
                className="block w-full pl-10 pr-3 py-2 border border-white/20 rounded-xl leading-5 bg-card/10 text-white placeholder-white/50 focus:outline-none focus:bg-card/20 focus:ring-0 sm:text-sm transition-colors"
              />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <OwnerNavigationNotificationBell />
            <button className="p-2 text-white/80 hover:text-white hover:bg-card/10 rounded-full transition-colors" title="Messages">
              <MessageSquare className="w-5 h-5" />
            </button>
            
            <button className="flex items-center gap-1.5 bg-[#F5A623] hover:bg-[#E09612] text-white px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ml-2 shadow-sm" title="Quick Add">
              <Plus className="w-4 h-4" />
              <span>Quick Add</span>
            </button>

            <div className="h-6 w-px bg-card/20 mx-1"></div>
            
            <ThemeToggle />

            {/* Profile Dropdown */}
            <div className="relative ml-2" title="User Profile Menu">
              <button 
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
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
                  <div className="fixed inset-0 z-10" onClick={() => setIsProfileMenuOpen(false)} />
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
                      <Link href={OWNER_PROFILE_ROUTES.details} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <User className="w-4 h-4 mr-3 text-gray-400" /> My Profile
                      </Link>
                      <Link href={OWNER_PROFILE_ROUTES.personal} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <FileText className="w-4 h-4 mr-3 text-gray-400" /> Personal Information
                      </Link>
                      <Link href={OWNER_PROFILE_ROUTES.security} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <ShieldCheck className="w-4 h-4 mr-3 text-gray-400" /> Security (2FA/Password)
                      </Link>
                      <Link href={OWNER_PROFILE_ROUTES.sessions} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2 text-sm text-secondary hover:bg-page">
                        <HistoryIcon className="w-4 h-4 mr-3 text-gray-400" /> Active Sessions
                      </Link>
                    </div>
                    
                    <div className="border-t border-border/50 py-2">
                      <button onClick={handleLogout} className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium">
                        <LogOut className="w-4 h-4 mr-3" /> Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>
        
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
