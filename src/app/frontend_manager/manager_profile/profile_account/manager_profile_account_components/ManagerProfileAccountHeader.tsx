// @ts-nocheck
'use client';
import React from 'react';
import { User, LogOut } from 'lucide-react';

export default function ManagerProfileAccountHeader() {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <User className="w-6 h-6"/>
            </div>
            My Profile & Security
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Manage your personal information, security settings, and active sessions.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 border border-red-100 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
  );
}
