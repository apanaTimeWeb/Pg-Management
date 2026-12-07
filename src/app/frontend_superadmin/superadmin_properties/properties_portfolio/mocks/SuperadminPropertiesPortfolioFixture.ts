// Existing sample records, not a live property portfolio.
import type {SuperadminPropertiesPortfolioRecord} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/types/superadmin_properties_portfolio.types';
export const SuperadminPropertiesPortfolioFixture:readonly SuperadminPropertiesPortfolioRecord[]=[
    { id: 'PG-001', name: 'Sunshine Boys PG', owner: 'Rahul Sharma', mobile: '+91 9876543210', email: 'rahul@sunshine.com', city: 'Gurugram', totalBeds: 50, occupiedBeds: 45, status: 'Active', plan: 'Professional', type: 'Boys', created: '01 Jan 2026' },
    { id: 'PG-002', name: 'Comfort Girls PG', owner: 'Neha Verma', mobile: '+91 9123456789', email: 'neha@comfort.com', city: 'Delhi', totalBeds: 100, occupiedBeds: 90, status: 'Active', plan: 'Basic', type: 'Girls', created: '15 Feb 2026' },
    { id: 'PG-003', name: 'Elite Stay Co-ed', owner: 'Amit Singh', mobile: '+91 9988776655', email: 'amit@elitestay.com', city: 'Noida', totalBeds: 200, occupiedBeds: 180, status: 'Suspended', plan: 'Enterprise', type: 'Co-ed', created: '10 Mar 2026', suspendReason: 'Payment Default' },
    { id: 'PG-004', name: 'Green Valley PG', owner: 'Priya Sharma', mobile: '+91 9998887776', email: 'priya@green.com', city: 'Pune', totalBeds: 40, occupiedBeds: 0, status: 'Pending', plan: 'Pro', type: 'Girls', created: '02 Oct 2026' },
    { id: 'PG-005', name: 'Student Nest PG', owner: 'Vikas Kumar', mobile: '+91 9112233445', email: 'vikas@nest.in', city: 'Bangalore', totalBeds: 80, occupiedBeds: 70, status: 'Expired', plan: 'Basic', type: 'Boys', created: '01 Jan 2025' },
    { id: 'PG-006', name: 'Old Town Residency', owner: 'Rajesh Gupta', mobile: '+91 8887776665', email: 'rajesh@oldtown.com', city: 'Jaipur', totalBeds: 30, occupiedBeds: 10, status: 'Archived', plan: 'Basic', type: 'Co-ed', created: '15 Jun 2024' },
  ];
