import { Eye, Edit3, Phone, Briefcase } from 'lucide-react';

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
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border/50 bg-page/30 text-[10px] uppercase tracking-wider text-secondary">
                <th className="p-4 font-bold">Employee</th>
                <th className="p-4 font-bold">Role & Property</th>
                <th className="p-4 font-bold">Salary</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredStaff.map((staff, idx) => (
                <tr key={idx} className="hover:bg-page/30 transition-colors group">
                  <td className="p-4">
                    <p className="text-sm font-bold text-primary">{staff.name}</p>
                    <p className="text-xs font-semibold text-secondary flex items-center gap-1 mt-0.5"><Phone className="w-3 h-3"/> {staff.phone}</p>
                    <p className="text-[10px] text-[var(--text-disabled)] mt-1 font-mono">{staff.id}</p>
                  </td>
                  <td className="p-4 text-sm text-secondary font-medium">
                    <p className="text-primary font-bold flex items-center gap-1"><Briefcase className="w-3.5 h-3.5 text-[#F5A623]"/> {staff.role}</p>
                    <p className="mt-0.5 text-xs">{staff.property}</p>
                  </td>
                  <td className="p-4 text-sm font-medium text-secondary">₹{staff.salary}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 border rounded-md text-[10px] font-bold uppercase tracking-wide ${staff.status === 'Active' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-yellow-100 text-yellow-700 border-yellow-200'}`}>
                      {staff.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 rounded-lg border border-orange-200"><Edit3 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStaff.length === 0 && (
                <tr><td colSpan={5} className="p-8 text-center text-secondary font-medium">No staff members found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
  );
}
