'use client';

import { Save } from 'lucide-react';
import { OwnerProfileDetailsPhoto } from './OwnerProfileDetailsPhoto';
import { OwnerProfileDetailsFields } from './OwnerProfileDetailsFields';

/** Personal information retains the exact alert-only save behavior. */
export function OwnerProfileDetailsPersonal() {
  return (
              <div className="p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-bold text-primary">Personal Information</h2>
                  <button data-testid="owner_profile_details-personal-save" onClick={() => alert('Profile Updated Successfully!')} className="flex items-center gap-2 text-sm font-bold text-white bg-[#F5A623] hover:bg-[#e09612] px-4 py-2 rounded-lg transition-colors">
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 mb-8">
                  <OwnerProfileDetailsPhoto />

                  <OwnerProfileDetailsFields />
                </div>
              </div>
  );
}
