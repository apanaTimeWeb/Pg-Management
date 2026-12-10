import { Building2, Image as ImageIcon, MapPin, Phone, Globe } from 'lucide-react';

/** Original general sample fields; native uncontrolled values and options retained. */
export function OwnerSettingsConfigurationSampleGeneral() {
  return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-bold text-primary mb-6 border-b border-border/50 pb-4">General Settings</h2>
            
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              {/* Logo Uploader */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-32 h-32 rounded-2xl bg-page border-2 border-dashed border-border flex flex-col items-center justify-center text-gray-400 hover:bg-[var(--bg-overlay)] hover:border-[#F5A623] hover:text-[#F5A623] cursor-pointer transition-all">
                  <ImageIcon className="w-8 h-8 mb-2" />
                  <span className="text-xs font-bold">Upload Logo</span>
                </div>
                <span className="text-xs font-semibold text-[var(--text-disabled)]">Max size: 2MB</span>
              </div>

              {/* Form Fields */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-bold text-secondary mb-2">PG Name</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input data-testid="owner_settings_configuration-sample-general-1" type="text" defaultValue="SmartPG Varanasi" className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 transition-all outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-secondary mb-2">Contact Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input data-testid="owner_settings_configuration-sample-general-2" type="text" defaultValue="+91 9876543210" className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 transition-all outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-secondary mb-2">Website</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input data-testid="owner_settings_configuration-sample-general-3" type="text" defaultValue="www.smartpg.in" className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 transition-all outline-none" />
                  </div>
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-bold text-secondary mb-2">Full Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <textarea data-testid="owner_settings_configuration-sample-general-4" rows={3} defaultValue="Lanka, Near BHU Gate, Varanasi, UP 221005" className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/20 transition-all outline-none resize-none"></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>
  );
}
