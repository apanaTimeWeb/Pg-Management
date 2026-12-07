'use client';
import { Globe, UploadCloud } from 'lucide-react';

export function SuperadminSettingsConfigurationPlatformPreview() {
  return (
            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-info-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2 relative z-10">
                <Globe className="w-6 h-6 text-info" /> Platform Core Settings
              </h2>
              
              <div className="flex flex-col gap-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Platform Logos</label>
                  <div className="flex flex-wrap gap-4">
                    <div className="border-2 border-dashed border-border p-6 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-info hover:bg-info-bg motion-safe:transition-colors cursor-pointer text-center w-40">
                      <UploadCloud className="w-6 h-6 text-info" />
                      <span className="text-xs font-bold text-primary">Upload Logo</span>
                    </div>
                    <div className="border-2 border-dashed border-border p-6 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-info hover:bg-info-bg motion-safe:transition-colors cursor-pointer text-center w-40">
                      <UploadCloud className="w-6 h-6 text-info" />
                      <span className="text-xs font-bold text-primary">Upload Favicon</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Platform Name</label>
                  <input type="text" defaultValue="SmartPG Management" className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Contact Email</label>
                  <input type="email" defaultValue="support@smartpg.in" className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Support Contact Number</label>
                  <input type="text" defaultValue="+91 1800-123-4567" className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Official Website</label>
                  <input type="text" defaultValue="https://smartpg.in" className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Default Language</label>
                  <select className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                    <option>English (US)</option>
                    <option>Hindi (IN)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Timezone</label>
                  <select className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                    <option>Asia/Kolkata (IST)</option>
                    <option>America/New_York (EST)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Currency</label>
                  <select className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                    <option>INR (₹)</option>
                    <option>USD ($)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Date Format</label>
                  <select className="w-full px-4 py-3 bg-page border border-border rounded-xl focus:ring-2 focus:ring-info font-medium text-text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page">
                    <option>DD-MM-YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
            </div>
  );
}
