'use client';
import { HardDrive } from 'lucide-react';

export function SuperadminSettingsConfigurationStoragePreview() {
  return (
            <div className="bg-card border border-border/50 rounded-3xl p-8 shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-purple-bg rounded-full blur-3xl"></div>
              <h2 className="text-xl font-black text-primary mb-6 border-b border-border/50 pb-4 flex items-center gap-2 relative z-10">
                <HardDrive className="w-6 h-6 text-purple" /> File & Storage Settings
              </h2>
              
              <div className="flex flex-col gap-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Maximum File Upload Size</label>
                  <select className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-purple font-medium text-primary cursor-pointer">
                    <option>5 MB</option>
                    <option>10 MB</option>
                    <option>25 MB</option>
                    <option>50 MB</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Document Retention Period</label>
                  <select className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-purple font-medium text-primary cursor-pointer">
                    <option>1 Year after expiry</option>
                    <option>3 Years after expiry</option>
                    <option>Indefinite (Never delete)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider">Allowed File Types for Upload</label>
                  <input type="text" defaultValue=".jpg, .jpeg, .png, .pdf, .csv, .xlsx" className="w-full px-4 py-3 bg-bg-page border border-border/50 rounded-xl focus:ring-2 focus:ring-purple font-medium text-primary" />
                </div>
                
                <div className="md:col-span-2 pt-4 border-t border-border/50 space-y-4">
                  <label className="flex items-center justify-between p-4 bg-bg-page rounded-2xl border border-border/50 hover:border-purple/30 cursor-pointer motion-safe:transition-colors group">
                    <div>
                      <p className="font-bold text-primary group-hover:text-purple motion-safe:transition-colors">Auto Image Compression</p>
                      <p className="text-xs text-secondary font-medium mt-1">Compress uploaded images (ID proofs, Profile pics) automatically to save space.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-6 h-6 rounded border-border text-purple focus:ring-purple bg-bg-card" />
                  </label>
                </div>
              </div>
            </div>
  );
}
