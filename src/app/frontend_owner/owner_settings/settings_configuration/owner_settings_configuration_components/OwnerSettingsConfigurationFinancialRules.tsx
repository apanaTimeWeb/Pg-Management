'use client';

import { CreditCard } from 'lucide-react';
import type { OwnerSettingsConfigurationFormProps } from '../owner_settings_configuration_types/OwnerSettingsConfigurationTypes';

/** Original controlled rent due date and late fine; preserve native input constraints and parseInt behavior. */
export function OwnerSettingsConfigurationFinancialRules({ formData, onFormChange }: OwnerSettingsConfigurationFormProps) {
  return (
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-5 border-b border-border bg-primary-subtle flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                <h2 className="text-base font-bold text-primary">Financial Rules</h2>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-primary">Rent Due Date (Day of Month)</label>
                  <input data-testid="owner_settings_configuration-financial-due-date"
                    type="number" min="1" max="31"
                    value={formData.dueDate} onChange={e => onFormChange(p => ({...p, dueDate: parseInt(e.target.value)}))}
                    className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-sm font-medium text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                  <p className="text-xs text-secondary mt-1">When rent is considered due.</p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-primary">Late Fine Per Day (₹)</label>
                  <input data-testid="owner_settings_configuration-financial-late-fine"
                    type="number" min="0"
                    value={formData.lateFine} onChange={e => onFormChange(p => ({...p, lateFine: parseInt(e.target.value)}))}
                    className="w-full bg-input border border-border rounded-lg px-4 py-2.5 text-sm font-medium text-primary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                  <p className="text-xs text-secondary mt-1">Penalty applied after due date.</p>
                </div>
              </div>
            </div>
  );
}
