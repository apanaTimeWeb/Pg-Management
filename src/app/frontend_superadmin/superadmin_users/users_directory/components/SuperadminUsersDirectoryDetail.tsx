'use client';
import { Edit, ShieldAlert, PowerOff, Key, History, GraduationCap, MapPin, CheckCircle, Building } from 'lucide-react';
import type {SuperadminUsersDirectoryRecord} from '@/app/frontend_superadmin/superadmin_users/users_directory/types/superadmin_users_directory.types';
export function SuperadminUsersDirectoryDetail({selectedUser,onBack}:{selectedUser:SuperadminUsersDirectoryRecord;onBack:()=>void}){return (
        
        <div className="bg-card border border-border rounded-3xl shadow-sm motion-safe:animate-in motion-safe:slide-in-from-right-8 motion-safe:duration-slow flex flex-col min-h-[700px]">
          {/* Header */}
          <div className="p-6 border-b border-border flex items-center justify-between bg-page">
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => onBack()} className="px-3 py-1.5 border border-border bg-card rounded-xl text-sm font-bold text-text-secondary hover:text-text-primary motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">Back</button>
              <h2 className="text-xl font-black text-text-primary">User Profile</h2>
            </div>
            <div className="flex gap-2">
               <button type="button" disabled title="Unavailable: verified service required" className="bg-primary-subtle text-text-primary border border-border hover:bg-overlay px-4 py-2 rounded-xl font-bold flex items-center gap-2 motion-safe:transition-colors text-sm shadow-md focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Edit className="w-4 h-4"/> Edit Profile</button>
            </div>
          </div>

          <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
             
             {/* Left Column - Core Info */}
             <div className="md:col-span-1 space-y-6">
                <div className="bg-page border border-border p-6 rounded-3xl flex flex-col items-center text-center">
                   <div className={`w-24 h-24 rounded-full flex items-center justify-center font-black text-4xl mb-4 ${
                      selectedUser.role === 'Student' ? 'bg-primary-subtle text-text-primary' : 
                      selectedUser.role === 'Manager' ? 'bg-purple-bg text-purple' : 'bg-warning-bg text-warning'
                    }`}>
                      {selectedUser.name.charAt(0)}
                   </div>
                   <h3 className="text-2xl font-black text-text-primary">{selectedUser.name}</h3>
                   <span className="text-sm font-bold text-text-secondary mt-1">{selectedUser.id}</span>
                   <span className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold ${
                      selectedUser.status === 'Active' ? 'bg-success-bg text-success' : 
                      selectedUser.status === 'Pending' ? 'bg-warning-bg text-text-primary' : 
                      'bg-danger-bg text-danger'
                    }`}>
                      {selectedUser.status}
                    </span>
                </div>

                <div className="bg-page border border-border p-6 rounded-3xl space-y-4">
                   <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Contact Details</h4>
                   <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-text-secondary">Mobile</span>
                      <span className="text-sm font-bold text-text-primary">{selectedUser.mobile}</span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-text-secondary">Email</span>
                      <span className="text-sm font-bold text-text-primary">{selectedUser.email}</span>
                   </div>
                </div>

                <div className="bg-page border border-border p-6 rounded-3xl space-y-4">
                   <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">System Meta</h4>
                   <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-text-secondary">Created Date</span>
                      <span className="text-sm font-bold text-text-primary">{selectedUser.created}</span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-text-secondary">Last Login</span>
                      <span className="text-sm font-bold text-text-primary">{selectedUser.lastLogin}</span>
                   </div>
                </div>
             </div>

             {/* Right Column - Role Specific & Actions */}
             <div className="md:col-span-2 space-y-6">
                
                {/* Role Specific Block (e.g. Student) */}
                <div className="bg-card border-2 border-border p-6 rounded-3xl shadow-sm relative overflow-hidden">
                   <div className="absolute right-0 top-0 w-32 h-32 bg-primary-subtle rounded-bl-full"></div>
                   <h4 className="text-lg font-black text-text-primary mb-4 flex items-center gap-2">
                     {selectedUser.role === 'Student' ? <GraduationCap className="w-5 h-5 text-text-primary" /> : <Building className="w-5 h-5 text-purple" />}
                     {selectedUser.role} Details
                   </h4>
                   
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                      <div className="space-y-1">
                         <span className="text-xs font-bold text-text-secondary">Assigned PG</span>
                         <p className="text-sm font-bold text-text-primary flex items-center gap-1.5"><MapPin className="w-4 h-4 text-text-primary"/> {selectedUser.pg}</p>
                      </div>
                      
                      {selectedUser.role === 'Student' && (
                        <>
                          <div className="space-y-1">
                            <span className="text-xs font-bold text-text-secondary">Room & Bed</span>
                            <p className="text-sm font-bold text-text-primary">{selectedUser.details?.room ?? 'Unavailable'}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-xs font-bold text-text-secondary">Admission Status</span>
                            <p className={`text-sm font-bold ${selectedUser.details?.admission === 'Confirmed' ? 'text-success' : 'text-warning'}`}>{selectedUser.details?.admission ?? 'Unavailable'}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-xs font-bold text-text-secondary">Account Status</span>
                            <p className={`text-sm font-bold ${selectedUser.details?.account === 'Paid' ? 'text-success' : 'text-danger'}`}>{selectedUser.details?.account ?? 'Unavailable'}</p>
                          </div>
                        </>
                      )}
                   </div>
                </div>

                {/* Quick Actions Panel */}
                <div className="bg-page border border-border p-6 rounded-3xl">
                   <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Quick Administrative Actions</h4>
                   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {selectedUser.status !== 'Active' && (
                        <button type="button" disabled title="Unavailable: verified service required" className="flex flex-col items-center gap-2 p-4 bg-card border border-success rounded-2xl hover:bg-success-bg motion-safe:transition-colors text-success font-bold text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                           <CheckCircle className="w-6 h-6" /> Activate User
                        </button>
                      )}
                      {selectedUser.status === 'Active' && (
                        <button type="button" disabled title="Unavailable: verified service required" className="flex flex-col items-center gap-2 p-4 bg-card border border-danger rounded-2xl hover:bg-danger-bg motion-safe:transition-colors text-danger font-bold text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                           <ShieldAlert className="w-6 h-6" /> Suspend User
                        </button>
                      )}
                      <button type="button" disabled title="Unavailable: verified service required" className="flex flex-col items-center gap-2 p-4 bg-card border border-warning rounded-2xl hover:bg-warning-bg motion-safe:transition-colors text-warning font-bold text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                         <Key className="w-6 h-6" /> Reset Password
                      </button>
                      <button type="button" disabled title="Unavailable: verified service required" className="flex flex-col items-center gap-2 p-4 bg-card border border-danger rounded-2xl hover:bg-danger-bg motion-safe:transition-colors text-danger font-bold text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                         <PowerOff className="w-6 h-6" /> Force Logout
                      </button>
                      <button type="button" disabled title="Unavailable: verified service required" className="flex flex-col items-center gap-2 p-4 bg-card border border-info rounded-2xl hover:bg-info-bg motion-safe:transition-colors text-info font-bold text-sm focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                         <History className="w-6 h-6" /> View Login History
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>
);}
