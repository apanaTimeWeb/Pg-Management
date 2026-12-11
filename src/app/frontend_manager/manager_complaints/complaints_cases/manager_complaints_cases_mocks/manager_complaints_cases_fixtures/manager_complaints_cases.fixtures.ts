import type { Complaint } from '@/app/frontend_manager/manager_complaints/complaints_cases/manager_complaints_cases_types/ManagerComplaintsCasesViewTypes';
export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'C-089',
    student: 'Rahul Sharma',
    room: '102',
    category: 'Electrical',
    title: 'Fan not working properly',
    description: 'The ceiling fan is making a loud noise and rotating very slowly. Hard to sleep at night.',
    status: 'In Progress',
    priority: 'Medium',
    assignedTo: 'Ramesh (Electrician)',
    dateCreated: '03 Oct 2026, 09:30 AM',
    comments: [
      { user: 'Rahul Sharma', text: 'Please fix this today if possible.', time: '09:35 AM' },
      { user: 'Manager', text: 'Noted. Forwarded to maintenance.', time: '10:00 AM', isManager: true }
    ]
  },
  {
    id: 'C-090',
    student: 'Amit Kumar',
    room: '205',
    category: 'Internet',
    title: 'Wi-Fi keeps disconnecting',
    description: 'The Wi-Fi router on 2nd floor is turning off automatically every 10 minutes.',
    status: 'New',
    priority: 'High',
    dateCreated: '03 Oct 2026, 01:15 PM',
    comments: []
  },
  {
    id: 'C-091',
    student: 'Suresh Patel',
    room: '304',
    category: 'Cleaning',
    title: 'Room not cleaned',
    description: 'The housekeeping staff missed our room yesterday.',
    status: 'Reviewed',
    priority: 'Low',
    dateCreated: '02 Oct 2026, 05:45 PM',
    comments: []
  },
  {
    id: 'C-075',
    student: 'Vikas Singh',
    room: '105',
    category: 'Plumbing',
    title: 'Tap leaking continuously',
    description: 'Bathroom tap is leaking, causing water wastage.',
    status: 'Closed',
    priority: 'Medium',
    assignedTo: 'Plumber',
    resolution: 'Replaced the washer in the tap. Leakage stopped.',
    dateCreated: '01 Oct 2026, 11:20 AM',
    comments: []
  }
];
