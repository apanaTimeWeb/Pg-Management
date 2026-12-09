'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { OWNER_STAFF_DIRECTORY_ROUTES } from '@/app/frontend_owner/owner_staff/staff_directory/config/owner_staff_directory.url_config';

export interface OwnerStaffDirectoryCreateSuccessProps {
  successData: { email: string; password: string; loginUrl: string };
}

export function OwnerStaffDirectoryCreateSuccess({ successData }: OwnerStaffDirectoryCreateSuccessProps) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      <div className="bg-card border border-success rounded-lg p-4 sm:p-8 text-center space-y-6">
        <div className="w-16 h-16 bg-success-bg rounded-full flex items-center justify-center mx-auto text-success">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Demo Team Member Created!</h2>
          <p className="text-secondary text-sm">
            This account exists only in this browser's demo store. Server sign-in, invitations and first-login enforcement are not verified. Use synthetic credentials only.
          </p>
        </div>

        <div className="bg-page border border-border rounded-md p-4 sm:p-6 text-left space-y-4 max-w-md mx-auto">
          <div>
            <div className="text-xs text-secondary mb-1">Legacy login path (unverified)</div>
            <div className="font-mono text-sm text-text-primary break-all">{window.location.origin}{successData.loginUrl}</div>
          </div>
          <div>
            <div className="text-xs text-secondary mb-1">Email</div>
            <div className="font-mono text-sm text-text-primary break-all">{successData.email}</div>
          </div>
          <div>
            <div className="text-xs text-secondary mb-1">Temporary Password</div>
            <div className="font-mono text-sm text-text-primary break-all">{showPassword ? successData.password : '********'}</div>
            <button type="button" aria-pressed={showPassword} onClick={() => setShowPassword(value => !value)} className="text-xs text-text-primary underline mt-2">{showPassword ? 'Hide' : 'Show'} temporary password</button>
          </div>
        </div>

        <Link href={OWNER_STAFF_DIRECTORY_ROUTES.team} className="inline-block mt-4 bg-primary-subtle border border-primary text-text-primary px-6 py-2.5 rounded-md font-medium hover:bg-overlay motion-safe:transition-colors text-sm">
          Back to Team Directory
        </Link>
      </div>
    </div>
  );
}
