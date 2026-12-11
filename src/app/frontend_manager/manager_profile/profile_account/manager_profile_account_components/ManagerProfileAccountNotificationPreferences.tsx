'use client';
import React from 'react';
import { Bell } from 'lucide-react';

interface Props { emailNotifs: boolean; setEmailNotifs: (value: boolean) => void; smsNotifs: boolean; setSmsNotifs: (value: boolean) => void; pushNotifs: boolean; setPushNotifs: (value: boolean) => void; }
export default function ManagerProfileAccountNotificationPreferences({ emailNotifs, setEmailNotifs, smsNotifs, setSmsNotifs, pushNotifs, setPushNotifs }: Props) {
  return (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                
                <div>
                  <h3 className="text-lg font-bold text-primary mb-1 flex items-center gap-2">
                    <Bell className="w-5 h-5 text-indigo-600" /> Notification Preferences
                  </h3>
                  <p className="text-secondary text-sm mb-6">Choose how you want to receive alerts and updates regarding your assigned PG.</p>
                  
                  <div className="space-y-6 max-w-2xl">
                    
                    {/* Item */}
                    <div className="flex items-center justify-between p-4 border border-border/60 rounded-2xl bg-page/30">
                      <div>
                        <h4 className="font-bold text-primary">Email Notifications</h4>
                        <p className="text-sm text-secondary mt-0.5">Receive daily summaries, major alerts, and reports via email.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input aria-label="Email Notifications" type="checkbox" className="sr-only peer" checked={emailNotifs} onChange={() => setEmailNotifs(!emailNotifs)} />
                        <div className="w-11 h-6 bg-gray-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>

                    {/* Item */}
                    <div className="flex items-center justify-between p-4 border border-border/60 rounded-2xl bg-page/30">
                      <div>
                        <h4 className="font-bold text-primary">SMS Alerts</h4>
                        <p className="text-sm text-secondary mt-0.5">Get instant text messages for critical events like check-ins or emergencies.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input aria-label="SMS Alerts" type="checkbox" className="sr-only peer" checked={smsNotifs} onChange={() => setSmsNotifs(!smsNotifs)} />
                        <div className="w-11 h-6 bg-gray-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>

                    {/* Item */}
                    <div className="flex items-center justify-between p-4 border border-border/60 rounded-2xl bg-page/30">
                      <div>
                        <h4 className="font-bold text-primary">Push Notifications</h4>
                        <p className="text-sm text-secondary mt-0.5">Receive real-time alerts on your dashboard and mobile app.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input aria-label="Push Notifications" type="checkbox" className="sr-only peer" checked={pushNotifs} onChange={() => setPushNotifs(!pushNotifs)} />
                        <div className="w-11 h-6 bg-gray-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </label>
                    </div>

                  </div>
                  
                  <div className="mt-8">
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all">
                      Save Preferences
                    </button>
                  </div>
                </div>

              </div>
  );
}
