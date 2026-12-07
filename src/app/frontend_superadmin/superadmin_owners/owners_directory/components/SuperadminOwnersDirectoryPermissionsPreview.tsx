'use client';
import { Shield, Lock } from 'lucide-react';

export function SuperadminOwnersDirectoryPermissionsPreview() {
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-purple-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
                <Shield className="w-6 h-6 text-purple" /> Global Role Permissions
              </h2>
              
              <div className="relative z-10 space-y-8">
                <p className="text-sm font-medium text-text-secondary">Configure what actions the fixed login roles (Superadmin, Admin/Owner, Manager, Cook, Student) can perform across modules. New login roles cannot be created here.</p>

                {/* Roles Selector */}
                <div className="flex gap-2">
                   {['Superadmin', 'Admin/Owner', 'Manager', 'Cook', 'Student'].map((role, i) => (
                      <button key={i} type="button" disabled className={`px-4 py-2 rounded-xl text-sm font-bold motion-safe:transition-colors ${role === 'Admin/Owner' ? 'bg-purple-bg text-purple border border-purple' : 'bg-page border border-border text-text-secondary hover:text-primary'}`}>
                        {role}
                      </button>
                   ))}
                </div>

                {/* Permissions Matrix for Selected Role */}
                <div className="bg-page border border-border rounded-2xl overflow-hidden">
                  <div className="p-4 bg-purple-bg border-b border-border">
                    <h3 className="font-bold text-text-primary flex items-center gap-2"><Lock className="w-4 h-4 text-purple" /> Permissions for: <span className="text-purple">Admin/Owner</span></h3>
                  </div>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border">
                        <th scope="col" className="py-3 px-6 text-xs font-bold text-text-secondary uppercase tracking-wider">Module</th>
                        <th scope="col" className="py-3 px-6 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">View</th>
                        <th scope="col" className="py-3 px-6 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Add</th>
                        <th scope="col" className="py-3 px-6 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Edit (Own)</th>
                        <th scope="col" className="py-3 px-6 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      {[
                        { module: 'Student Module', view: true, add: true, edit: true, del: false },
                        { module: 'Fees / Payments', view: true, add: true, edit: true, del: false },
                        { module: 'PG Setup', view: true, add: false, edit: true, del: false },
                        { module: 'Reports', view: true, add: false, edit: false, del: false },
                        { module: 'Staff Management', view: true, add: true, edit: true, del: true },
                      ].map((perm, i) => (
                        <tr key={i} className="hover:bg-card motion-safe:transition-colors">
                          <td className="py-4 px-6 text-sm font-bold text-text-primary">{perm.module}</td>
                          <td className="py-4 px-6 text-center"><input type="checkbox" defaultChecked={perm.view} className="w-5 h-5 rounded border-border text-purple focus:ring-purple bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" /></td>
                          <td className="py-4 px-6 text-center"><input type="checkbox" defaultChecked={perm.add} className="w-5 h-5 rounded border-border text-purple focus:ring-purple bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" /></td>
                          <td className="py-4 px-6 text-center"><input type="checkbox" defaultChecked={perm.edit} className="w-5 h-5 rounded border-border text-purple focus:ring-purple bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" /></td>
                          <td className="py-4 px-6 text-center"><input type="checkbox" defaultChecked={perm.del} className="w-5 h-5 rounded border-border text-purple focus:ring-purple bg-page focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="p-4 border-t border-border flex justify-end bg-card">
                     <button type="button" disabled aria-disabled="true" className="bg-primary-subtle text-text-primary border border-border px-6 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-overlay disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Save Permissions</button>
                  </div>
                </div>

              </div>
            </div>
  );
}
