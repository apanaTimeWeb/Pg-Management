'use client';
import React from 'react';
import { User, CheckCircle2, Smartphone, Mail, Building, MapPin } from 'lucide-react';

export default function ManagerProfileAccountPersonalInformation() {
  return (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center gap-4 border-b border-border/50 pb-6">
                  <div className="w-20 h-20 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 border-2 border-indigo-200">
                    <User className="w-10 h-10" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-primary">Rohan Sharma</h2>
                    <p className="text-secondary font-medium">Manager</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-md text-xs font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Active
                      </span>
                      <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 rounded-md text-xs font-bold">
                        ID: MGR-2023-089
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-secondary flex items-center gap-2">
                      <Smartphone className="w-4 h-4" /> Mobile Number
                    </label>
                    <input aria-label="Mobile Number" 
                      type="text" 
                      defaultValue="+91 9876543210" 
                      readOnly 
                      className="w-full px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-bold text-primary focus:outline-none cursor-not-allowed opacity-80"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-secondary flex items-center gap-2">
                      <Mail className="w-4 h-4" /> Email Address
                    </label>
                    <input aria-label="Email Address" 
                      type="text" 
                      defaultValue="rohan.manager@smartpg.com" 
                      readOnly 
                      className="w-full px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-bold text-primary focus:outline-none cursor-not-allowed opacity-80"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-secondary flex items-center gap-2">
                      <Building className="w-4 h-4" /> Assigned PG
                    </label>
                    <input aria-label="Assigned PG" 
                      type="text" 
                      defaultValue="Sunrise PG" 
                      readOnly 
                      className="w-full px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-bold text-primary focus:outline-none cursor-not-allowed opacity-80"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-secondary flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> Assigned Building
                    </label>
                    <input aria-label="Assigned Building" 
                      type="text" 
                      defaultValue="Block A (Boys)" 
                      readOnly 
                      className="w-full px-4 py-2.5 bg-input border border-border rounded-xl text-sm font-bold text-primary focus:outline-none cursor-not-allowed opacity-80"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button className="bg-gradient-to-r from-[#1A3A5C] to-[#122a42] hover:from-[#152e4a] hover:to-[#0f2338] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all">
                    Request Profile Update
                  </button>
                </div>
              </div>
  );
}
