// Existing demonstration records, not a live user directory.
import type {SuperadminUsersDirectoryRecord} from '@/app/frontend_superadmin/superadmin_users/users_directory/types/superadmin_users_directory.types';
export const SuperadminUsersDirectoryFixture:readonly SuperadminUsersDirectoryRecord[]=[
    { id: 'USR-8901', name: 'Neha Verma', role: 'Student', pg: 'Comfort Girls PG', mobile: '+91 9876543210', email: 'neha@gmail.com', status: 'Active', created: '01 Oct 2026', lastLogin: '2 hrs ago', details: { room: '201-B', admission: 'Confirmed', account: 'Paid' } },
    { id: 'USR-8902', name: 'Vikas Kumar', role: 'Manager', pg: 'Sunshine Boys PG', mobile: '+91 9123456789', email: 'vikas@sunshine.com', status: 'Active', created: '15 Aug 2025', lastLogin: '5 mins ago', details: {} },
    { id: 'USR-8903', name: 'Ramesh Singh', role: 'Cook', pg: 'Elite Stay Co-ed', mobile: '+91 9988776655', email: 'ramesh.c@gmail.com', status: 'Suspended', created: '10 Jan 2026', lastLogin: '1 week ago', details: {} },
    { id: 'USR-8904', name: 'Priya Sharma', role: 'Student', pg: 'Comfort Girls PG', mobile: '+91 9998887776', email: 'priya@gmail.com', status: 'Pending', created: '02 Oct 2026', lastLogin: 'Never', details: { room: 'Unassigned', admission: 'Pending Approval', account: 'Unpaid' } },
  ];
