// @ts-nocheck
'use client';
import React from 'react';
import { User } from 'lucide-react';
import type { SessionUser } from '@/lib/types';

interface Props { user: SessionUser | null; }
export default function ManagerSettingsConfigurationProfileFields({ user }: Props) {
  return (
      <div className="bg-card border border-border rounded-[var(--radius-lg)] p-5">
        <h2 className="text-lg font-black text-primary mb-4 flex items-center gap-2 border-b border-border pb-2">
          <User className="w-5 h-5 text-theme-primary" /> Profile Settings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-secondary mb-1 block">Full Name</label>
            <input 
              type="text" 
              className="w-full bg-input border border-border rounded-md px-3 py-2 text-sm text-primary outline-none focus:border-theme-primary" 
              defaultValue={user?.name || ''} 
            />
          </div>
          <div>
            <label className="text-xs font-bold text-secondary mb-1 block">Email</label>
            <input 
              type="email" 
              disabled
              className="w-full bg-input/50 border border-border rounded-md px-3 py-2 text-sm text-secondary outline-none cursor-not-allowed" 
              value={user?.id || 'manager@pg.com'} 
            />
          </div>
          <div>
            <label className="text-xs font-bold text-secondary mb-1 block">Phone Number</label>
            <input 
              type="text" 
              className="w-full bg-input border border-border rounded-md px-3 py-2 text-sm text-primary outline-none focus:border-theme-primary" 
              defaultValue="9876543210" 
            />
          </div>
        </div>
      </div>
  );
}
