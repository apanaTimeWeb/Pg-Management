'use client';
import { Building } from 'lucide-react';

export function SuperadminSettingsConfigurationPgDefaultsPreview() {
  return (
            <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-success-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2 relative z-10">
                <Building className="w-6 h-6 text-success" /> Default PG Templates
              </h2>
              
              <div className="flex flex-col gap-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Default Room Types</label>
                  <select className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-success font-medium text-primary cursor-pointer">
                    <option>Single AC, Double Non-AC, Triple AC</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Default Bed Types</label>
                  <select className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-success font-medium text-primary cursor-pointer">
                    <option>Standard, Bunk Bed, Premium</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Default Payment Modes</label>
                  <select className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-success font-medium text-primary cursor-pointer">
                    <option>UPI, Cash, Credit Card, Net Banking</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Default Leave Types</label>
                  <select className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-success font-medium text-primary cursor-pointer">
                    <option>Home Visit, Vacation, Sick Leave</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Default Meal Types</label>
                  <select className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-success font-medium text-primary cursor-pointer">
                    <option>Breakfast, Lunch, Snacks, Dinner</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Default Complaint Categories</label>
                  <select className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-success font-medium text-primary cursor-pointer">
                    <option>Plumbing, Electrical, Internet, Food</option>
                  </select>
                </div>
              </div>
            </div>
  );
}
