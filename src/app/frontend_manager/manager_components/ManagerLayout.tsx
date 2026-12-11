// RESPONSIBILITY: Renders the ManagerLayout component.
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MANAGER_PROFILE_ACCOUNT_ROUTES } from '@/app/frontend_manager/manager_profile/profile_account/manager_profile_account_url_config';
import { usePathname } from 'next/navigation';
import { 
  Menu, X, ShieldAlert, Building2, LogOut, ChevronDown, ChevronRight, User, FileText, ShieldCheck
} from 'lucide-react';

import { MENU_ITEMS } from '@/app/frontend_manager/manager_components/ManagerLayout_constants';

import { clearSession } from '@/app/frontend_manager/manager_lib/manager_auth/ManagerSession';
import { useManagerSession } from '@/app/frontend_manager/manager_components/manager_hooks/useManagerSession';
import { useManagerPropertyContext } from '@/app/frontend_manager/manager_components/ManagerPropertyContext';
import { useManagerI18n } from '@/app/frontend_manager/ManagerI18n';
import { ManagerForcePasswordChangeModal } from '@/app/frontend_manager/manager_auth/manager_auth_components/ManagerForcePasswordChangeModal';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LogoutModal } from '@/components/ui/LogoutModal';

import type { DictKey } from '@/app/frontend_manager/ManagerI18n';
import '../manager-theme.css';

type MenuItem = { key: string; icon: React.ElementType; href: string; label?: string };
export function ManagerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const user = useManagerSession();
  const { properties, selectedPropertyId, setSelectedPropertyId } = useManagerPropertyContext();
  const { lang, setLang, t } = useManagerI18n();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  console.log('ManagerLayout render ' + JSON.stringify({ selectedPropertyId, propCount: properties.length }));
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);
  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsProfileMenuOpen(false);
    setIsLogoutModalOpen(true);
  };
  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    if (typeof window !== 'undefined') {
      clearSession();
      window.location.href = '/';
    }
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row manager-portal manager-theme bg-page text-primary" style={{ background: 'var(--bg-page)', color: 'var(--text-primary)' }}>
      <ManagerForcePasswordChangeModal 
        user={user} 
        onSuccess={() => { /* handled internally */ }} 
      />
      {/* Mobile Header - Gradient matching homepage */}
      <div
        className="md:hidden flex items-center justify-between p-3 shrink-0 sticky top-0 z-50 shadow-md"
        style={{ background: 'linear-gradient(135deg, #1A3A5C 0%, #2D7D9A 100%)' }}
      >
        <div className="flex items-center gap-2">
          <button aria-label="Open navigation" aria-expanded={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen(true)} className="text-white p-1.5 hover:bg-white/20 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 active:bg-white/30">
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-1.5 font-bold text-white">
            <ShieldAlert className="text-[#F5A623] w-5 h-5" />
            <span className="text-lg">Smart<span style={{ color: '#F5A623' }}>PG</span></span>
          </div>
        </div>
        <div className="flex items-center gap-3 relative">
          <ThemeToggle />
          
          <button 
            aria-label="Profile menu" aria-expanded={isProfileMenuOpen} onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F5A623] text-white font-bold text-sm shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 ring-2 ring-transparent focus:ring-white/50 active:scale-95 transition-transform"
          >
            {user?.name?.[0]?.toUpperCase() || 'M'}
          </button>

          {/* Mobile Profile Dropdown */}
          {isProfileMenuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)}></div>
              <div className="absolute right-0 top-full mt-3 w-64 bg-card rounded-xl shadow-2xl border border-border z-50 overflow-hidden py-1 animate-in slide-in-from-top-2 fade-in duration-200">
                <div className="px-4 py-3 border-b border-border bg-page/50 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F5A623] flex items-center justify-center text-white text-lg font-bold">
                    {user?.name?.[0]?.toUpperCase() || 'M'}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-bold text-primary truncate">{user?.name || 'Manager'}</p>
                    <p className="text-xs text-secondary truncate">{user?.email || 'manager@example.com'}</p>
                  </div>
                </div>
                
                <div className="py-2">
                  <Link href={MANAGER_PROFILE_ACCOUNT_ROUTES.page} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-primary hover:bg-page font-semibold transition-colors">
                    <User className="w-4 h-4 mr-3 text-secondary" /> My Profile
                  </Link>
                  <Link href={MANAGER_PROFILE_ACCOUNT_ROUTES.page + '?tab=personal'} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-primary hover:bg-page font-semibold transition-colors">
                    <FileText className="w-4 h-4 mr-3 text-secondary" /> Personal Information
                  </Link>
                  <Link href={MANAGER_PROFILE_ACCOUNT_ROUTES.page + '?tab=security'} onClick={() => setIsProfileMenuOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-primary hover:bg-page font-semibold transition-colors">
                    <ShieldCheck className="w-4 h-4 mr-3 text-secondary" /> Security Settings
                  </Link>
                </div>
                
                <div className="border-t border-border py-1.5 bg-page/40">
                  <button onClick={handleLogout} className="flex items-center w-full px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-700 dark:hover:text-red-300 font-bold transition-colors">
                    <LogOut className="w-4 h-4 mr-3" /> Logout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      {/* Sidebar - Dark Navy with Gold Active Items */}
      <aside
        className={`w-64 flex-col sticky top-0 h-screen shrink-0 z-50 overflow-y-auto ${isMobileMenuOpen ? 'flex absolute left-0 shadow-2xl' : 'hidden md:flex'}`}
        style={{ background: '#1A3A5C', borderRight: '1px solid rgba(255,255,255,0.08)' }}
      >
        {/* Sidebar Header */}
        <div
          className="flex items-center justify-between px-5 py-4 shrink-0"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-white/15 rounded-lg flex items-center justify-center border border-white/20">
              <ShieldAlert className="text-[#F5A623] w-4 h-4" />
            </div>
            <span className="font-bold text-white text-base">Smart<span style={{ color: '#F5A623' }}>PG</span> <span className="font-normal text-white/60 text-sm">Manager</span></span>
          </div>
          <button aria-label="Close navigation" className="md:hidden text-white/70 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
        {/* Nav section label */}
        <div className="px-4 pt-4 pb-2">
          <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.35)' }}>Navigation</span>
        </div>
        <nav className="px-3 pb-8 space-y-0.5">
          {MENU_ITEMS.map((item: any) => {
            const label = item.label || t(item.key as DictKey);
            const isActive = pathname.startsWith(item.href);
            const hasSub = !!item.subItems;
            const isExpanded = expandedMenu === item.key;
            
            return (
              <div key={item.key} className="flex flex-col">
                <div 
                  onClick={() => {
                    if (hasSub) {
                       setExpandedMenu(isExpanded ? null : item.key);
                    } else {
                       if(typeof window !== 'undefined') window.location.href = item.href;
                    }
                  }}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold motion-safe:transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#1A3A5C] shadow-lg'
                      : 'text-white/65 hover:text-white hover:bg-white/10'
                  }`}
                  style={isActive ? { background: '#F5A623' } : {}}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={`w-4 h-4 ${isActive ? 'text-[#1A3A5C]' : 'text-white/50'}`} />
                    {label}
                  </div>
                  {hasSub && (
                    isExpanded ? <ChevronDown className={`w-4 h-4 ${isActive ? 'text-[#1A3A5C]' : ''}`}/> : <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#1A3A5C]' : ''}`}/>
                  )}
                </div>
                {hasSub && isExpanded && (
                  <div className="pl-11 pr-4 py-2 flex flex-col gap-2 border-l border-white/10 ml-6 mt-1 mb-1">
                    {item.subItems.map((sub: any) => (
                      <Link 
                        key={sub.label} 
                        href={sub.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-white/60 hover:text-[#F5A623] text-xs font-semibold transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Desktop Header - gradient matching homepage */}
        <header
          className="hidden md:flex h-16 items-center px-6 justify-between shrink-0 sticky top-0 z-20 shadow-md"
          style={{ background: 'linear-gradient(135deg, #1A3A5C 0%, #2D7D9A 100%)' }}
        >
          <h2 className="text-base font-bold text-white capitalize tracking-wide">
            {pathname.split('/')[2]?.replace(/-/g, ' ') || 'Dashboard'}
          </h2>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            {/* Language Switcher */}
            <div className="flex items-center bg-white/10 border border-white/20 rounded-lg overflow-hidden text-xs font-bold">
              <button 
                aria-label="English" aria-pressed={lang === 'en'} onClick={() => setLang('en')}
                className={`px-3 py-1.5 transition-colors ${lang === 'en' ? 'bg-white/25 text-white' : 'text-white/60 hover:text-white'}`}
              >EN</button>
              <button 
                aria-label="Hindi" aria-pressed={lang === 'hi'} onClick={() => setLang('hi')}
                className={`px-3 py-1.5 transition-colors ${lang === 'hi' ? 'bg-white/25 text-white' : 'text-white/60 hover:text-white'}`}
              >हिं</button>
            </div>
            {/* Property Switcher */}
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-3 py-1.5">
              <Building2 className="w-4 h-4 text-white/70 shrink-0" />
              {properties.length <= 1 ? (
                <div className="text-sm font-semibold text-white truncate max-w-[130px]">
                  {properties.length === 1 ? (properties[0] as { name: string }).name : 'No Property'}
                </div>
              ) : (
                <select aria-label="Select property" 
                  className="bg-transparent text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer w-full max-w-[130px] truncate"
                  value={selectedPropertyId}
                  onChange={(e) => setSelectedPropertyId(e.target.value)}
                >
                  {properties.map(p => (
                    <option key={(p as { id: string }).id} value={(p as { id: string }).id} className="text-black">
                      {(p as { id: string; name: string }).name}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <div className="text-xs text-white/70">
              👤 <strong className="text-white">{user?.name}</strong>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-1.5 text-xs font-bold bg-white/15 text-white border border-white/25 hover:bg-white/25 px-3 py-1.5 rounded-lg transition-all">
              <LogOut className="w-3.5 h-3.5" />
              {t('logout')}
            </button>
          </div>
        </header>
        <div className="flex-1 overflow-x-hidden w-full" style={{ color: 'var(--text-primary)' }}>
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