'use client';

import { ThemeToggle } from '@/components/ui/ThemeToggle';

/** Original desktop-only hero and theme control. */
export function OwnerAuthLoginHero() {
  return (
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[var(--primary-navy)] items-center justify-center">
        <div className="absolute top-0 left-0 w-full h-full opacity-20" style={{ background: 'var(--gradient-hero)' }}></div>
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-[var(--primary-teal)] blur-[120px] opacity-50 mix-blend-screen"></div>
        <div className="absolute bottom-[10%] -left-[20%] w-[60%] h-[60%] rounded-full bg-[var(--primary-gold)] blur-[120px] opacity-30 mix-blend-screen"></div>
        <div className="absolute top-8 right-8 z-20"><ThemeToggle /></div>
        <div className="relative z-10 p-12 max-w-lg text-center text-white">
          <h3 className="text-4xl font-bold mb-4 leading-tight">Owner Portal</h3>
          <p className="text-lg text-blue-100 opacity-90 leading-relaxed">
            Manage your daily operations, view important updates, and streamline your workflow with SmartPG.
          </p>
        </div>
      </div>
  );
}
