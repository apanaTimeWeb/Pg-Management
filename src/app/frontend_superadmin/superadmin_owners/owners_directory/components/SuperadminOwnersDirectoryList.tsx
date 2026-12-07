'use client';
import { Search, Filter, Eye, Edit, Trash2, MoreVertical, CheckCircle, ShieldAlert, Key, PowerOff, Mail, History } from 'lucide-react';
import { maskSuperadminOwnersDirectoryPhone, maskSuperadminOwnersDirectoryEmail } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/utils/superadmin_owners_directory_contact.utils';
import type { SuperadminOwnersDirectoryListProps } from '@/app/frontend_superadmin/superadmin_owners/owners_directory/types/superadmin_owners_directory_preview.types';
export function SuperadminOwnersDirectoryList({ search, setSearch, visibleOwners, setSelectedOwner }: SuperadminOwnersDirectoryListProps) {
  return (
            <div className="bg-card border border-border rounded-3xl shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow overflow-hidden flex flex-col h-full">
              <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="text" aria-label="Search sample owners" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search Admins by name, PG, email..." className="pl-9 pr-4 py-2 w-72 bg-card border border-border rounded-xl text-sm focus:ring-2 focus:ring-border-focus font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                  </div>
                  <button type="button" disabled aria-disabled="true" className="p-2 border border-border bg-card rounded-xl text-text-secondary hover:text-text-primary motion-safe:transition-colors tooltip disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Advanced Filter" aria-label="Advanced Filter"><Filter className="w-4 h-4"  aria-hidden="true"/></button>
                </div>
              </div>

              <div className="flex-1 overflow-auto p-4">
                <table aria-label="Owner directory preview" className="w-full text-left border-collapse whitespace-nowrap">
                  <thead>
                    <tr className="bg-page border-b border-border">
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Admin Info</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">PG / Plan</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Status</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Last Login</th>
                      <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {visibleOwners.length === 0 && <tr><td colSpan={5} className="p-6 text-center text-text-secondary">No matching sample owners.</td></tr>}
                    {visibleOwners.map(own => (
                      <tr key={own.id} className="hover:bg-page motion-safe:transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-info-bg text-info flex items-center justify-center font-bold text-sm">
                              {own.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-bold text-primary">{own.name}</div>
                              <div className="text-xs text-text-secondary font-medium">{maskSuperadminOwnersDirectoryPhone(own.mobile)} • {maskSuperadminOwnersDirectoryEmail(own.email)}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-bold text-text-primary">{own.pg}</div>
                          <div className="text-xs font-bold text-text-secondary mt-1">{own.plan} Plan</div>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${
                            own.status === 'Active' ? 'bg-success-bg text-success' : 'bg-danger-bg text-danger'
                          }`}>
                            {own.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-sm text-text-secondary font-medium">{own.lastLogin}</td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button type="button" aria-label={`View profile for ${own.name}`} onClick={() => setSelectedOwner(own)} className="min-h-[44px] min-w-[44px] p-1.5 text-text-primary hover:bg-primary-subtle rounded-lg motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="View Profile"><Eye className="w-4 h-4" /></button>
                            <button type="button" disabled aria-disabled="true" className="p-1.5 text-info hover:bg-info-bg rounded-lg motion-safe:transition-colors tooltip disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Edit Admin" aria-label="Edit Admin"><Edit className="w-4 h-4"  aria-hidden="true"/></button>
                            <button type="button" disabled aria-disabled="true" className="p-1.5 text-danger hover:bg-danger-bg rounded-lg motion-safe:transition-colors tooltip disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Delete Admin" aria-label="Delete Admin"><Trash2 className="w-4 h-4"  aria-hidden="true"/></button>
                            <details className="relative text-left">
                              <summary aria-label={`Unavailable account actions for ${own.name}`} className="cursor-pointer rounded-md border border-border px-2 py-1 text-sm text-text-secondary">Actions</summary>
                              <div className="mt-2 w-48 rounded-lg border border-border bg-card">
                                <div className="p-2 space-y-1 text-left">
                                  {own.status !== 'Active' && <button type="button" disabled aria-disabled="true" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><CheckCircle className="w-4 h-4 text-success"/> Activate</button>}
                                  {own.status === 'Active' && <button type="button" disabled aria-disabled="true" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><ShieldAlert className="w-4 h-4 text-danger"/> Suspend</button>}
                                  <button type="button" disabled aria-disabled="true" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Key className="w-4 h-4 text-warning"/> Reset Password</button>
                                  <button type="button" disabled aria-disabled="true" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><PowerOff className="w-4 h-4 text-danger"/> Force Logout</button>
                                  <button type="button" disabled aria-disabled="true" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Mail className="w-4 h-4 text-purple"/> Verify Email/Mobile</button>
                                  <button type="button" disabled aria-disabled="true" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><History className="w-4 h-4 text-text-secondary"/> Login History</button>
                                </div>
                              </div>
                            </details>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
  );
}
