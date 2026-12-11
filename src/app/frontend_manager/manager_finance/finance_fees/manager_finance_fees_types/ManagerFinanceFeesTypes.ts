/** Local view model; source values remain in the existing rupee units. */
export type FeeStatus = 'Overdue' | 'Pending' | 'Upcoming' | 'Paid';

export interface FeeDetail {
  rent: number;
  mess: number;
  electricity: number;
  other: number;
  fine: number;
  discount: number;
  paid: number;
}

export interface StudentFee {
  id: string;
  student: string;
  room: string;
  dueDate: string;
  status: FeeStatus;
  details: FeeDetail;
}


export type ManagerFinanceFilter = 'all' | 'paid' | 'pending' | 'overdue' | 'upcoming';
export interface EnrichedInvoice { id: string; propertyId: string; studentId: string; amount: number; status: 'paid' | 'pending' | 'overdue'; dueDate: string; month: string; createdAt: string; studentName?: string; roomBed?: string }
export interface ManagerFinanceStats { totalExpectedRent: number; totalCollectedRent: number; pendingRentAmount: number; totalStudents: number; studentsPaidCount: number; studentsPendingCount: number }
export interface ManagerFinanceData { invoices: EnrichedInvoice[]; stats: ManagerFinanceStats | null; loading: boolean; filter: ManagerFinanceFilter; currentPage: number; totalPages: number; paginatedData: EnrichedInvoice[] }
export interface UseManagerFinanceReturn extends ManagerFinanceData { setFilter: (f: ManagerFinanceFilter) => void; setCurrentPage: (p: number) => void; handleMarkPaid: (invId: string, amount: number) => boolean; handleSendReminder: (studentName: string) => void; selectedPropertyId: string | null; ctxLoading: boolean; error: boolean; loadData: () => void; authorized: boolean }
