import { ShieldCheck, CheckCircle2, XCircle } from 'lucide-react';
import type { TeamMember } from '@/app/frontend_owner/owner_staff/staff_directory/types/owner_staff_directory.types';

/** Existing staff details permissions presentation; no mutations. */
export function OwnerStaffDirectoryDetailsPermissions({ member }: { member: TeamMember }) {
  return (
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[16px] font-semibold text-text-primary flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-text-primary" />
                Role Permissions
              </h3>
              <div className="px-2.5 py-1 bg-page border border-border rounded-full text-[11px] font-semibold text-secondary uppercase">
                Security Matrix
              </div>
            </div>
            
            <div className="space-y-3">
              {[
                { label: 'Edit Rent & Bills', key: 'canEditRent', desc: 'Can modify student rent amounts and generate bills.' },
                { label: 'Add Expenses', key: 'canAddExpense', desc: 'Can log daily expenses for assigned properties.' },
                { label: 'Onboard New Students', key: 'canOnboardStudent', desc: 'Can admit new students and assign beds.' },
                { label: 'Broadcast Messages', key: 'canBroadcast', desc: 'Can send WhatsApp broadcasts to students.' },
                { label: 'Collect Cash Payments', key: 'canCollectCash', desc: 'Authorized to collect and log cash payments.' },
              ].map((perm) => {
                const hasPerm = member.profile.permissions?.[perm.key as keyof typeof member.profile.permissions] === true;
                return (
                  <div key={perm.key} className="flex items-start gap-4 p-4 rounded-md bg-page border border-border hover:bg-card motion-safe:transition-colors motion-safe:duration-200">
                    <div className="mt-0.5 shrink-0">
                      {hasPerm ? (
                        <div className="w-5 h-5 rounded-full bg-success-bg border border-success flex items-center justify-center">
                           <CheckCircle2 className="w-3.5 h-3.5 text-text-primary" aria-hidden="true" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-card border border-border flex items-center justify-center">
                           <XCircle className="w-3.5 h-3.5 text-secondary" />
                        </div>
                      )}
                    </div>
                    <div>
                      <span className="text-sm font-bold text-text-primary">
                        {perm.label}
                      </span>
                      <span className="ml-2 text-xs text-secondary">{hasPerm ? 'Granted (demo)' : 'Not granted'}</span>
                      <p className="text-[12px] text-secondary mt-0.5 leading-relaxed">
                        {perm.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
  );
}
