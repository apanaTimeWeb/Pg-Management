// Source-preserved local view; live service contract is not verified.
'use client';
import { Activity, AlertTriangle, Clock, CheckCircle } from 'lucide-react';
export function SuperadminInfrastructureHealthJobsPanel(){
 return (
  <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-info-bg rounded-full blur-3xl"></div>
    <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center justify-between relative z-10">
      <div className="flex items-center gap-2"><Clock className="w-6 h-6 text-info" /> Background Jobs</div>
      <div className="flex items-center gap-2 text-sm font-bold text-info bg-info-bg px-3 py-1.5 rounded-xl border border-info">
        <Activity className="w-4 h-4 motion-safe:animate-pulse" /> 3 Jobs Running
      </div>
    </h2>
    
    <div className="grid grid-cols-1 gap-4 relative z-10">
      {[
        { name: 'Subscription Reminders', type: 'Notification', status: 'Running', progress: '45%', color: 'text-info', bg: 'bg-info-bg' },
        { name: 'Invoice Generation (Monthly)', type: 'Data Processing', status: 'Pending', progress: '0%', color: 'text-warning', bg: 'bg-warning-bg' },
        { name: 'System Cleanup (Temp files)', type: 'Cleanup Job', status: 'Success', progress: '100%', color: 'text-success', bg: 'bg-success-bg' },
        { name: 'Data Migration Sync', type: 'Data Processing', status: 'Failed', progress: '12%', color: 'text-danger', bg: 'bg-danger-bg' },
      ].map((job, i) => (
        <div key={i} className="p-5 bg-page border border-border rounded-2xl hover:border-border-focus motion-safe:transition-colors">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-bold text-text-primary flex items-center gap-2">{job.name}</h3>
              <p className="text-xs text-text-secondary font-medium mt-1">Type: {job.type}</p>
            </div>
            <span className={`px-3 py-1 rounded-lg text-xs font-bold ${job.bg} ${job.color} flex items-center gap-1`}>
              {job.status === 'Running' && <Activity className="w-3 h-3 motion-safe:animate-spin-slow" />}
              {job.status === 'Failed' && <AlertTriangle className="w-3 h-3" />}
              {job.status === 'Success' && <CheckCircle className="w-3 h-3" />}
              {job.status === 'Pending' && <Clock className="w-3 h-3" />}
              {job.status}
            </span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-2 rounded-full bg-border overflow-hidden">
            <div className={`h-full ${job.status === 'Failed' ? 'bg-danger' : job.status === 'Success' ? 'bg-success' : 'bg-info'}`} style={{ width: job.progress }}></div>
          </div>
        </div>
      ))}
    </div>
  </div>
 );
}
