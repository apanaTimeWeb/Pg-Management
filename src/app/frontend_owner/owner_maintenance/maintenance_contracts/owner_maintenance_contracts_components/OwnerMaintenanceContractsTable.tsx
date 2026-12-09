import { Shield, Phone } from 'lucide-react';
import { OWNER_MAINTENANCE_CONTRACTS_STATUS_CONFIG, OWNER_MAINTENANCE_CONTRACTS_COLUMNS } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_constants/OwnerMaintenanceContractsConstants';
import type { OwnerMaintenanceContractsRecord } from '@/app/frontend_owner/owner_maintenance/maintenance_contracts/owner_maintenance_contracts_types/OwnerMaintenanceContractsTypes';

interface OwnerMaintenanceContractsTableProps {
  amcContracts: OwnerMaintenanceContractsRecord[];
  totalAmcValue: number;
}

export function OwnerMaintenanceContractsTable({ amcContracts, totalAmcValue }: OwnerMaintenanceContractsTableProps) {
  const statusBadge = (status: string) => {
    const cfg = OWNER_MAINTENANCE_CONTRACTS_STATUS_CONFIG[status] || { color: 'text-secondary', bg: 'bg-page', label: status };
    return <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.color} ${cfg.bg}`}>{cfg.label}</span>;
  };

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-primary">Annual Maintenance Contracts</h2>
          <p className="text-xs text-secondary mt-0.5">Total value: ₹{(totalAmcValue / 1000).toFixed(0)}K/year</p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-page border-b border-border">
              {OWNER_MAINTENANCE_CONTRACTS_COLUMNS.map(h => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-secondary uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {amcContracts.length === 0 ? (
              <tr><td colSpan={8} className="text-center py-16 text-secondary">No AMC contracts found.</td></tr>
            ) : amcContracts.map(contract => (
              <tr key={contract.id} className="border-b border-border hover:bg-page/50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[rgba(45,125,154,0.1)] flex items-center justify-center shrink-0">
                      <Shield className="w-4 h-4 text-[#2D7D9A]" />
                    </div>
                    <span className="font-semibold text-primary">{contract.service}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-secondary">{contract.vendor}</td>
                <td className="px-4 py-3 font-bold text-primary">₹{contract.amount.toLocaleString('en-IN')}</td>
                <td className="px-4 py-3 text-secondary text-xs">{contract.frequency}</td>
                <td className="px-4 py-3 text-secondary text-xs">
                  {contract.nextServiceDate ? new Date(contract.nextServiceDate).toLocaleDateString('en-IN') : '—'}
                </td>
                <td className="px-4 py-3 text-secondary text-xs">
                  {new Date(contract.endDate).toLocaleDateString('en-IN')}
                </td>
                <td className="px-4 py-3">{statusBadge(contract.status)}</td>
                <td className="px-4 py-3">
                  <a href={`tel:${contract.contactPhone}`} className="flex items-center gap-1 text-[#2D7D9A] hover:underline text-xs font-medium">
                    <Phone className="w-3 h-3" /> {contract.contactPhone}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
