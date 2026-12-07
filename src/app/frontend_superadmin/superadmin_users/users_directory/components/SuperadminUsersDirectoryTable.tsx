'use client';
import { Users, Search, Filter, Eye, Edit, ShieldAlert, PowerOff, Key, History, MoreVertical, CheckCircle } from 'lucide-react';
import type {SuperadminUsersDirectoryRecord,SuperadminUsersDirectoryView} from '@/app/frontend_superadmin/superadmin_users/users_directory/types/SuperadminUsersDirectory.types';
export function SuperadminUsersDirectoryTable({activeTab,filteredUsers,onSelect,search,onSearch}:{activeTab:SuperadminUsersDirectoryView;filteredUsers:readonly SuperadminUsersDirectoryRecord[];onSelect:(record:SuperadminUsersDirectoryRecord)=>void;search:string;onSearch:(value:string)=>void}){return (
        <div className="flex h-[700px]">
          {/* User Table Area */}
          <div className="w-full flex-1 bg-card border border-border/50 rounded-3xl shadow-sm flex flex-col h-full overflow-hidden animate-in fade-in slide-in-from-right-8 duration-500 relative">
            <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-bg-page/50">
              <div className="flex items-center gap-3">
                 <h2 className="text-xl font-black text-primary capitalize">{activeTab === 'all' ? 'All Users' : activeTab}</h2>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="search" aria-label="Search users" value={search} onChange={event=>onSearch(event.target.value)} placeholder="Search users by name, mobile, ID..." className="pl-9 pr-4 py-2 w-72 bg-card border border-border/50 rounded-xl text-sm focus:ring-2 focus:ring-theme-primary font-medium" />
                </div>
                <button disabled title="Unavailable: verified service required" className="p-2 border border-border/50 bg-card rounded-xl text-secondary hover:text-primary transition-colors tooltip"><Filter className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-bg-page/50 border-b border-border/50">
                    <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">User Info</th>
                    <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">Role & PG</th>
                    <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider text-center">Status</th>
                    <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider">Last Login</th>
                    <th className="py-3 px-4 text-xs font-bold text-secondary uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {filteredUsers.length===0 && <tr><td colSpan={5} className="p-6 text-center text-text-secondary">No matching sample users.</td></tr>}
                  {filteredUsers.map((usr) => (
                    <tr key={usr.id} className="hover:bg-bg-page/50 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                            usr.role === 'Student' ? 'bg-primary-subtle text-theme-primary' : 
                            usr.role === 'Manager' ? 'bg-purple-bg text-purple' : 'bg-warning-bg text-warning'
                          }`}>
                            {usr.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-primary">{usr.name}</div>
                            <div className="text-xs text-secondary font-medium">{usr.id} • {usr.mobile}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className={`text-xs font-bold uppercase tracking-wider ${
                            usr.role === 'Student' ? 'text-theme-primary' : 
                            usr.role === 'Manager' ? 'text-purple' : 'text-warning'
                          }`}>{usr.role}</div>
                        <div className="text-xs text-secondary font-medium mt-1 truncate max-w-[150px]">{usr.pg}</div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${
                          usr.status === 'Active' ? 'bg-success-bg text-success' : 
                          usr.status === 'Pending' ? 'bg-warning-bg text-warning-fg' : 
                          'bg-danger-bg text-danger'
                        }`}>
                          {usr.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-secondary font-medium">{usr.lastLogin}</td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => onSelect(usr)} className="p-1.5 text-theme-primary hover:bg-primary-subtle rounded-lg transition-colors tooltip" title="View Profile"><Eye className="w-4 h-4" /></button>
                          <div className="relative group/menu">
                            <button disabled type="button" title="Unavailable: verified service or workflow required" className="p-1.5 text-secondary hover:bg-bg-page rounded-lg transition-colors"><MoreVertical className="w-4 h-4" /></button>
                            {/* Dropdown Menu */}
                            <div className="absolute right-0 mt-2 w-48 bg-card border border-border/50 rounded-xl shadow-xl opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all z-50">
                              <div className="p-2 space-y-1">
                                <button disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-primary hover:bg-bg-page rounded-lg flex items-center gap-2"><Edit className="w-4 h-4 text-info"/> Edit User</button>
                                {usr.status !== 'Active' && <button disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-primary hover:bg-bg-page rounded-lg flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success"/> Activate</button>}
                                {usr.status === 'Active' && <button disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-primary hover:bg-bg-page rounded-lg flex items-center gap-2"><ShieldAlert className="w-4 h-4 text-danger"/> Suspend</button>}
                                <button disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-primary hover:bg-bg-page rounded-lg flex items-center gap-2"><Key className="w-4 h-4 text-warning"/> Reset Password</button>
                                <button disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-primary hover:bg-bg-page rounded-lg flex items-center gap-2"><PowerOff className="w-4 h-4 text-danger"/> Force Logout</button>
                                <button disabled title="Unavailable: verified service required" className="w-full text-left px-3 py-2 text-sm font-bold text-primary hover:bg-bg-page rounded-lg flex items-center gap-2"><History className="w-4 h-4 text-purple"/> View Activity</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="p-4 border-t border-border/50 bg-bg-page/50 flex items-center justify-between text-sm z-10">
              <span className="text-secondary font-medium">Showing {filteredUsers.length ? 1 : 0} to {filteredUsers.length} of {filteredUsers.length} users</span>
              <div className="flex items-center gap-2">
                 <button className="px-3 py-1 bg-card border border-border/50 rounded-lg text-secondary hover:text-primary disabled:opacity-50 font-bold" disabled>Prev</button>
                 <button disabled title="Unavailable: verified service required" className="px-3 py-1 bg-theme-primary text-white rounded-lg font-bold">1</button>
                 <button className="px-3 py-1 bg-card border border-border/50 rounded-lg text-secondary hover:text-primary disabled:opacity-50 font-bold" disabled>Next</button>
              </div>
            </div>
          </div>
        </div>
);}
