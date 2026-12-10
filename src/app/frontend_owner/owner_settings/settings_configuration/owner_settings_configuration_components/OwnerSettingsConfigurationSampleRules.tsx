/** Original rules sample fields; native uncontrolled values and options retained. */
export function OwnerSettingsConfigurationSampleRules() {
  return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-bold text-primary mb-6 border-b border-border/50 pb-4">House Rules & Policies</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-xl">
                  <div>
                    <h3 className="font-bold text-primary text-sm">Curfew Timing</h3>
                    <p className="text-xs text-[var(--text-disabled)]">Main gate locking time</p>
                  </div>
                  <input data-testid="owner_settings_configuration-sample-rules-1" type="time" defaultValue="22:30" className="px-3 py-1.5 border border-border rounded-lg text-sm font-bold outline-none" />
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-xl">
                  <div>
                    <h3 className="font-bold text-primary text-sm">Smoking & Alcohol</h3>
                    <p className="text-xs text-[var(--text-disabled)]">Are they allowed on premises?</p>
                  </div>
                  <select data-testid="owner_settings_configuration-sample-rules-2" className="px-3 py-1.5 border border-border rounded-lg text-sm font-bold outline-none text-red-600 bg-red-50">
                    <option>Strictly Prohibited</option>
                    <option>Allowed in Balcony</option>
                    <option>Allowed</option>
                  </select>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-border rounded-xl">
                  <div>
                    <h3 className="font-bold text-primary text-sm">Noise Policy</h3>
                    <p className="text-xs text-[var(--text-disabled)]">Quiet hours</p>
                  </div>
                  <input data-testid="owner_settings_configuration-sample-rules-3" type="text" defaultValue="11 PM to 6 AM" className="w-32 px-3 py-1.5 border border-border rounded-lg text-sm font-bold outline-none" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col p-4 border border-border rounded-xl h-full">
                  <h3 className="font-bold text-primary text-sm mb-2">Other Custom Rules</h3>
                  <textarea data-testid="owner_settings_configuration-sample-rules-4" 
                    rows={6}
                    defaultValue="1. Visitors not allowed in rooms after 8 PM.&#10;2. Use of heavy electrical appliances (heaters/inductions) is not allowed.&#10;3. Any damage to PG property will be deducted from the security deposit."
                    className="w-full flex-1 p-3 border border-border rounded-lg text-sm outline-none resize-none focus:border-[#F5A623]"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
  );
}
