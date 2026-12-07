'use client';
import { Users, Search, Filter, Eye, Edit, ShieldAlert, PowerOff, Key, History, MoreVertical, CheckCircle } from 'lucide-react';
import { maskSuperadminUsersDirectoryPhone } from '@/app/frontend_superadmin/superadmin_users/users_directory/utils/superadmin_users_directory_contact.utils';
import type {SuperadminUsersDirectoryRecord,SuperadminUsersDirectoryView} from '@/app/frontend_superadmin/superadmin_users/users_directory/types/superadmin_users_directory.types';
export function SuperadminUsersDirectoryTable({activeTab,filteredUsers,onSelect,search,onSearch}:{activeTab:SuperadminUsersDirectoryView;filteredUsers:readonly SuperadminUsersDirectoryRecord[];onSelect:(record:SuperadminUsersDirectoryRecord)=>void;search:string;onSearch:(value:string)=>void}){return (
        <div className="flex min-h-[400px]">
          {/* User Table Area */}
          <div className="w-full flex-1 bg-card border border-border rounded-3xl shadow-sm flex flex-col min-w-0 overflow-hidden motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-8 motion-safe:duration-xslow relative">
            <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page">
              <div className="flex items-center gap-3">
                 <h2 className="text-xl font-black text-text-primary capitalize">{activeTab === 'all' ? 'All Users' : activeTab}</h2>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="search" aria-label="Search users" value={search} onChange={event=>onSearch(event.target.value)} placeholder="Search users by name, mobile, ID..." className="pl-9 pr-4 py-2 w-full max-w-72 bg-card border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                </div>
                <button type="button" disabled title="Unavailable: verified service required" className="p-2 border border-border bg-card rounded-xl text-text-secondary hover:text-text-primary motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" aria-label="Unavailable: verified service required"><Filter className="w-4 h-4"  aria-hidden="true"/></button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4">
              <table aria-label="User directory preview" className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-page border-b border-border">
                    <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">User Info</th>
                    <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Role & PG</th>
                    <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Status</th>
                    <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Last Login</th>
                    <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredUsers.length===0 && <tr><td colSpan={5} className="p-6 text-center text-text-secondary">No matching sample users.</td></tr>}
                  {filteredUsers.map((usr) => (
                    <tr key={usr.id} className="hover:bg-page motion-safe:transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                            usr.role === 'Student' ? 'bg-primary-subtle text-text-primary' : 
                            usr.role === 'Manager' ? 'bg-purple-bg text-purple' : 'bg-warning-bg text-warning'
                          }`}>
                            {usr.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-text-primary">{usr.name}</div>
                            <div className="text-xs text-text-secondary font-medium">{usr.id} • {maskSuperadminUsersDirectoryPhone(usr.mobile)}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className={`text-xs font-bold uppercase tracking-wider ${
                            usr.role === 'Student' ? 'text-text-primary' : 
                            usr.role === 'Manager' ? 'text-purple' : 'text-warning'
                          }`}>{usr.role}</div>
                        <div className="text-xs text-text-secondary font-medium mt-1 truncate max-w-[150px]">{usr.pg}</div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${
                          usr.status === 'Active' ? 'bg-success-bg text-success' : 
                          usr.status === 'Pending' ? 'bg-warning-bg text-text-primary' : 
                          'bg-danger-bg text-danger'
                        }`}>
                          {usr.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-text-secondary font-medium">{usr.lastLogin}</td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button type="button" aria-label={`View profile for ${usr.name}`} onClick={() => onSelect(usr)} className="min-h-[44px] min-w-[44px] p-1.5 text-text-primary hover:bg-primary-subtle rounded-lg motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="View Profile"><Eye className="w-4 h-4" /></button>
                          <details className="relative text-left">
                            <summary aria-label={`Unavailable account actions for ${usr.name}`} className="cursor-pointer rounded-md border border-border px-2 py-1 text-sm text-text-secondary">Actions</summary>
                            <div className="mt-2 w-48 rounded-lg border border-border bg-card">
                              <div className="p-2 space-y-1">
                                <button type="button" disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Edit className="w-4 h-4 text-info"/> Edit User</button>
                                {usr.status !== 'Active' && <button type="button" disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><CheckCircle className="w-4 h-4 text-success"/> Activate</button>}
                                {usr.status === 'Active' && <button type="button" disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><ShieldAlert className="w-4 h-4 text-danger"/> Suspend</button>}
                                <button type="button" disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Key className="w-4 h-4 text-warning"/> Reset Password</button>
                                <button type="button" disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><PowerOff className="w-4 h-4 text-danger"/> Force Logout</button>
                                <button type="button" disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><History className="w-4 h-4 text-purple"/> View Activity</button>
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
            {/* Pagination */}
            <div className="p-4 border-t border-border bg-page flex items-center justify-between text-sm z-10">
              <span className="text-text-secondary font-medium">Showing {filteredUsers.length} matching preview users</span>
              <div className="flex items-center gap-2">
                 <button className="px-3 py-1 bg-card border border-border rounded-lg text-text-secondary hover:text-text-primary disabled:opacity-50 font-bold focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" disabled>Prev</button>
                 <button type="button" disabled title="Unavailable: verified service required" className="px-3 py-1 bg-primary-subtle text-text-primary border border-border rounded-lg font-bold focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">1</button>
                 <button className="px-3 py-1 bg-card border border-border rounded-lg text-text-secondary hover:text-text-primary disabled:opacity-50 font-bold focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" disabled>Next</button>
              </div>
            </div>
          </div>
        </div>
);}
