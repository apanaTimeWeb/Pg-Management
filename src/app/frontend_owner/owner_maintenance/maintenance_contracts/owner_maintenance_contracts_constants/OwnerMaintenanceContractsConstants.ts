export const OWNER_MAINTENANCE_CONTRACTS_STATUS_CONFIG: Record<string, { color: string; bg: string; label: string }> = {
  Active:      { color: 'text-success', bg: 'bg-success-bg',  label: 'Active' },
  Expiring:    { color: 'text-warning', bg: 'bg-warning-bg',  label: 'Expiring Soon' },
  Expired:     { color: 'text-danger',  bg: 'bg-danger-bg',   label: 'Expired' },
  Scheduled:   { color: 'text-[#2D7D9A]', bg: 'bg-[rgba(45,125,154,0.1)]', label: 'Scheduled' },
  Completed:   { color: 'text-success', bg: 'bg-success-bg',  label: 'Completed' },
  'Due Soon':  { color: 'text-warning', bg: 'bg-warning-bg',  label: 'Due Soon' },
  Overdue:     { color: 'text-danger',  bg: 'bg-danger-bg',   label: 'Overdue' },
};

export const OWNER_MAINTENANCE_CONTRACTS_COLUMNS = ['Service', 'Vendor', 'Contract Value', 'Frequency', 'Next Service', 'Expiry', 'Status', 'Contact'] as const;
