import { Eye, Edit3, Phone, Briefcase } from 'lucide-react';
import { maskSensitiveData, displayValue } from '@/app/frontend_owner/owner_staff/staff_directory/utils/OwnerStaffDirectoryDisplay';

type OwnerStaffDirectorySampleRow = {
  id: string;
  name: string;
  role: string;
  phone: string;
  property: string;
  salary: number;
  status: string;
};

export function OwnerStaffDirectorySampleTable({ filteredStaff }: { filteredStaff: OwnerStaffDirectorySampleRow[] }) {
  return (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse"><caption className="sr-only">Sample staff directory; profile and edit actions are unavailable for sample records.</caption>
            <thead>
              <tr className="border-b border-border bg-page text-xs uppercase tracking-wider text-secondary">
                <th scope="col" className="p-4 font-bold">Employee</th>
                <th scope="col" className="p-4 font-bold">Role & Property</th>
                <th scope="col" className="p-4 font-bold">Salary</th>
                <th scope="col" className="p-4 font-bold">Status</th>
                <th scope="col" className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredStaff.map(staff => (
                <tr key={staff.id} className="hover:bg-page motion-safe:transition-colors group">
                  <td className="p-4">
                    <p className="text-sm font-bold text-text-primary">{displayValue(staff.name)}</p>
                    <p className="text-xs font-semibold text-secondary flex items-center gap-1 mt-0.5"><Phone className="w-3 h-3"/> {maskSensitiveData(staff.phone)}</p>
                    <p className="text-[10px] text-secondary mt-1 font-mono">{staff.id}</p>
                  </td>
                  <td className="p-4 text-sm text-secondary font-medium">
                    <p className="text-text-primary font-bold flex items-center gap-1"><Briefcase className="w-3.5 h-3.5 text-text-primary"/> {displayValue(staff.role)}</p>
                    <p className="mt-0.5 text-xs">{displayValue(staff.property)}</p>
                  </td>
                  <td className="p-4 text-sm font-medium text-secondary">{Number.isFinite(staff.salary) ? '₹' + staff.salary.toLocaleString('en-IN') : '–'}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 border rounded-md text-[10px] font-bold uppercase tracking-wide ${staff.status === 'Active' ? 'bg-success-bg text-text-primary border-success' : 'bg-warning-bg text-text-primary border-warning'}`}>
                      {displayValue(staff.status)}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button type="button" disabled aria-label="View profile unavailable in sample view" className="p-1.5 text-secondary bg-card rounded-lg border border-border disabled:cursor-not-allowed"><Eye className="w-4 h-4" /></button>
                      <button type="button" disabled aria-label="Edit profile unavailable in sample view" className="p-1.5 text-secondary bg-card rounded-lg border border-border disabled:cursor-not-allowed"><Edit3 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStaff.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-secondary font-medium"><span role="status">No staff members found.</span></td></tr>
              )}
            </tbody>
          </table>
        </div>
  );
}
