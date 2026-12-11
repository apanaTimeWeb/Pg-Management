import type { ManagerFinanceFilter } from '@/app/frontend_manager/manager_finance/finance_fees/types/ManagerFinanceFees.types';
export const MANAGER_FINANCE_FEES_FILTERS: ReadonlyArray<{value: ManagerFinanceFilter; label: string}> = [{value:'all',label:'All'},{value:'overdue',label:'Overdue'},{value:'pending',label:'Pending'},{value:'upcoming',label:'Upcoming'},{value:'paid',label:'Paid'}];
