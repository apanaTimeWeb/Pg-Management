import type { OwnerMaintenancePreventiveSampleRow } from '@/app/frontend_owner/owner_maintenance/maintenance_preventive/owner_maintenance_preventive_types/OwnerMaintenancePreventiveTypes';

const SAMPLE_TASKS: OwnerMaintenancePreventiveSampleRow[] = [
  { id: 'TKT-901', title: 'AC Not Cooling', category: 'Electrical', room: '101', reportedBy: 'Aman Singh', date: '02 Oct 2026', status: 'Pending', priority: 'High' },
  { id: 'TKT-902', title: 'Tap Leaking', category: 'Plumbing', room: '304', reportedBy: 'Rahul Sharma', date: '05 Oct 2026', status: 'Assigned', priority: 'Medium' },
  { id: 'TKT-903', title: 'WiFi Very Slow', category: 'IT/Network', room: '205', reportedBy: 'Vikram Patel', date: '10 Oct 2026', status: 'Resolved', priority: 'Medium' },
];

export function createOwnerMaintenancePreventiveSamples(): OwnerMaintenancePreventiveSampleRow[] {
  return SAMPLE_TASKS.map(task => ({ ...task }));
}
