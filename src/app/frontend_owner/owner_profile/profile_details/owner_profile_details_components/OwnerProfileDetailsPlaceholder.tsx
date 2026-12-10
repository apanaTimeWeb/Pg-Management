import { Edit3 } from 'lucide-react';

/** Original PG information, contact and notifications placeholders. */
export function OwnerProfileDetailsPlaceholder({ activeTab }: { activeTab: string }) {
  return (
              <div className="p-6 md:p-8 flex flex-col items-center justify-center h-full text-center animate-in fade-in zoom-in-95 duration-500 pt-24">
                <div className="w-20 h-20 bg-page rounded-full flex items-center justify-center mb-4">
                  <Edit3 className="w-8 h-8 text-gray-400" />
                </div>
                <h2 className="text-xl font-bold text-primary mb-2 capitalize">{activeTab.replace('_', ' ')} Settings</h2>
                <p className="text-[var(--text-disabled)] max-w-sm">This section allows you to manage your {activeTab.replace('_', ' ')} preferences. Form fields will be available here.</p>
              </div>
  );
}
