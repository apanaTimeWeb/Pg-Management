// @ts-nocheck
'use client';
import React from 'react';
import { Monitor, Laptop, Smartphone, Clock } from 'lucide-react';

export default function ManagerProfileAccountSessions() {
  return (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                        <Monitor className="w-5 h-5 text-indigo-600" /> Active Sessions
                      </h3>
                      <p className="text-secondary text-sm">Devices currently logged into your account.</p>
                    </div>
                    <button className="text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                      Terminate All Other Sessions
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Current Session */}
                    <div className="flex items-start gap-4 p-4 border border-indigo-200 bg-indigo-50/30 rounded-2xl">
                      <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                        <Laptop className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-primary flex items-center gap-2">
                            Windows PC - Chrome
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-md text-[10px] font-black uppercase tracking-wider">Current</span>
                          </h4>
                        </div>
                        <p className="text-secondary text-sm mt-1">IP: 192.168.1.45 • Mumbai, India</p>
                        <p className="text-indigo-600/80 text-xs font-medium mt-1">Active right now</p>
                      </div>
                    </div>

                    {/* Other Session */}
                    <div className="flex items-start gap-4 p-4 border border-border/60 bg-page/30 rounded-2xl">
                      <div className="p-3 bg-gray-100 text-gray-500 rounded-xl">
                        <Smartphone className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-primary">iPhone 13 - Safari</h4>
                          <button className="text-red-500 hover:text-red-700 text-sm font-bold">Logout</button>
                        </div>
                        <p className="text-secondary text-sm mt-1">IP: 103.45.67.89 • Delhi, India</p>
                        <p className="text-gray-500 text-xs font-medium mt-1">Last active: 2 hours ago</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border/50 pt-8">
                  <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-indigo-600" /> Recent Login History
                  </h3>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border/50">
                          <th className="pb-3 text-sm font-bold text-secondary">Date & Time</th>
                          <th className="pb-3 text-sm font-bold text-secondary">Device / Browser</th>
                          <th className="pb-3 text-sm font-bold text-secondary">IP Address</th>
                          <th className="pb-3 text-sm font-bold text-secondary">Status</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        <tr className="border-b border-border/30 hover:bg-page/50 transition-colors">
                          <td className="py-4 text-primary font-medium">03 Oct 2026, 10:30 AM</td>
                          <td className="py-4 text-secondary">Windows PC • Chrome</td>
                          <td className="py-4 text-secondary">192.168.1.45</td>
                          <td className="py-4">
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-xs font-bold">Success</span>
                          </td>
                        </tr>
                        <tr className="border-b border-border/30 hover:bg-page/50 transition-colors">
                          <td className="py-4 text-primary font-medium">02 Oct 2026, 08:15 PM</td>
                          <td className="py-4 text-secondary">iPhone 13 • Safari</td>
                          <td className="py-4 text-secondary">103.45.67.89</td>
                          <td className="py-4">
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-xs font-bold">Success</span>
                          </td>
                        </tr>
                        <tr className="hover:bg-page/50 transition-colors">
                          <td className="py-4 text-primary font-medium">01 Oct 2026, 11:45 PM</td>
                          <td className="py-4 text-secondary">Unknown Device</td>
                          <td className="py-4 text-secondary">45.22.11.90</td>
                          <td className="py-4">
                            <span className="px-2 py-1 bg-red-100 text-red-700 rounded-md text-xs font-bold">Failed</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
  );
}
