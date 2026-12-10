import type { LucideIcon } from 'lucide-react';

/** Existing display-only fixture; not an authoritative audit event DTO. */
export interface OwnerAuditActivity {
  id: number;
  who: string;
  role: string;
  action: string;
  module: string;
  record: string;
  date: string;
  status: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  border: string;
}
export interface OwnerAuditFiltersProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  filterModule: string;
  setFilterModule: (value: string) => void;
}
