import { ShieldCheck, IndianRupee, Clock, Calendar } from 'lucide-react';
import type { TeamMember } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';

/** Existing staff details employment presentation; no mutations. */
export function OwnerStaffDirectoryDetailsEmployment({ member }: { member: TeamMember }) {
  return (
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <h3 className="text-[16px] font-semibold text-primary mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              Employment Details
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-page border border-border rounded-md">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-sm bg-primary-subtle flex items-center justify-center">
                    <IndianRupee className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-[11px] font-semibold text-secondary uppercase">Monthly Salary</span>
                </div>
                <div className="text-[24px] font-bold text-primary pl-9">
                  ₹{member.profile.salary.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="p-4 bg-page border border-border rounded-md">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-sm bg-primary-subtle flex items-center justify-center">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-[11px] font-semibold text-secondary uppercase">Work Shift</span>
                </div>
                <div className="text-[20px] font-bold text-primary pl-9 mt-1">
                  {member.profile.shift}
                </div>
              </div>
              
              <div className="p-4 bg-page border border-border rounded-md sm:col-span-2">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-sm bg-primary-subtle flex items-center justify-center">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-[11px] font-semibold text-secondary uppercase">Date Joined</span>
                </div>
                <div className="text-[18px] font-semibold text-primary pl-9">
                  {new Date(member.profile.joinDate).toLocaleDateString('en-IN', {day: '2-digit', month:'long', year:'numeric'})}
                </div>
              </div>
            </div>
          </div>
  );
}
