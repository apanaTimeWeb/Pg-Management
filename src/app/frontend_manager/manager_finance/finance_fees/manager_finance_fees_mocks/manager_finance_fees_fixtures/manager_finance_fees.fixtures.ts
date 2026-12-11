import type { StudentFee } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_types/ManagerFinanceFeesTypes';
// Original unused sample data, retained only as a fixture.
export const INITIAL_FEES: StudentFee[] = [
  {
    id: 'F-1001',
    student: 'Rahul Sharma',
    room: '102',
    dueDate: '01 Oct 2026',
    status: 'Overdue',
    details: { rent: 8000, mess: 3000, electricity: 500, other: 0, fine: 200, discount: 0, paid: 5000 }
  },
  {
    id: 'F-1002',
    student: 'Amit Kumar',
    room: '205',
    dueDate: '05 Oct 2026',
    status: 'Pending',
    details: { rent: 9000, mess: 3500, electricity: 400, other: 100, fine: 0, discount: 500, paid: 0 }
  },
  {
    id: 'F-1003',
    student: 'Suresh Patel',
    room: '304',
    dueDate: '10 Oct 2026',
    status: 'Upcoming',
    details: { rent: 8500, mess: 3000, electricity: 600, other: 0, fine: 0, discount: 0, paid: 0 }
  },
  {
    id: 'F-1004',
    student: 'Vikas Singh',
    room: '105',
    dueDate: '01 Oct 2026',
    status: 'Paid',
    details: { rent: 7500, mess: 3000, electricity: 450, other: 0, fine: 0, discount: 0, paid: 10950 }
  }
];

