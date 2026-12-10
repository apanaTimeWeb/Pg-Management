import { Wallet, IndianRupee } from 'lucide-react';

/** Original fees sample fields; native uncontrolled values and options retained. */
export function OwnerSettingsConfigurationSampleFees() {
  return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-bold text-primary mb-6 border-b border-border/50 pb-4">Fee & Payment Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-bold text-secondary mb-2">Rent Cycle</label>
                <select data-testid="owner_settings_configuration-sample-fees-1" className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 outline-none">
                  <option>Monthly (1st to 30th)</option>
                  <option>Monthly (Joining Date based)</option>
                  <option>Quarterly</option>
                  <option>Yearly</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-secondary mb-2">Default Due Date</label>
                <select data-testid="owner_settings_configuration-sample-fees-2" className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 outline-none">
                  <option>5th of every month</option>
                  <option>1st of every month</option>
                  <option>7th of every month</option>
                  <option>10th of every month</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-secondary mb-2">Grace Period (Days)</label>
                <input data-testid="owner_settings_configuration-sample-fees-3" type="number" defaultValue="3" className="w-full px-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-secondary mb-2">Late Fine (per day)</label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input data-testid="owner_settings_configuration-sample-fees-4" type="number" defaultValue="50" className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 outline-none" />
                </div>
              </div>
            </div>

            <div className="p-5 bg-page rounded-2xl border border-border">
              <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-[#F5A623]" /> Accepted Payment Methods
              </h3>
              <div className="flex flex-wrap gap-4">
                {['UPI / QR Code', 'Bank Transfer (NEFT/RTGS)', 'Cash', 'Credit/Debit Card'].map(method => (
                  <label key={method} className="flex items-center gap-2 bg-card px-4 py-2 rounded-lg border border-border cursor-pointer hover:border-[#F5A623]">
                    <input data-testid={`owner_settings_configuration-sample-fees-method-${method}`} type="checkbox" defaultChecked className="accent-[#F5A623]" />
                    <span className="text-sm font-semibold text-secondary">{method}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
  );
}
