// @ts-nocheck
'use client';
import React from 'react';
import { Save } from 'lucide-react';

interface Props { handleSave: () => void; }
export default function ManagerSettingsConfigurationSave({ handleSave }: Props) {
  return (
      <div className="flex justify-end pt-4">
        <button 
          onClick={handleSave}
          className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-[var(--radius-md)] font-bold text-sm flex items-center gap-2 motion-safe:transition-colors shadow-sm"
        >
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>
  );
}
