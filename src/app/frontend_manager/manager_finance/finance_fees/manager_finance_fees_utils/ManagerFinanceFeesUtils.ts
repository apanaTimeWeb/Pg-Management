import type { FeeStatus, FeeDetail, StudentFee, EnrichedInvoice, ManagerFinanceFilter } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_types/ManagerFinanceFeesTypes';
export const getStatusColor = (status: FeeStatus) => {
    switch (status) {
      case 'Overdue': return 'bg-danger-bg text-primary-text border-danger';
      case 'Pending': return 'bg-warning-bg text-primary-text border-warning';
      case 'Upcoming': return 'bg-info-bg text-primary-text border-info';
      case 'Paid': return 'bg-success-bg text-primary-text border-success';
    }
  };

export const calculateTotalDue = (details: FeeDetail) => {
    return (details.rent + details.mess + details.electricity + details.other + details.fine) - details.discount;
  };

export const calculateBalance = (details: FeeDetail) => {
    return calculateTotalDue(details) - details.paid;
  };


/** Retains the original invoice-to-fee mapping and arithmetic. */
export function mapInvoice(inv: EnrichedInvoice): StudentFee {
  const status: FeeStatus = inv.status === 'paid' ? 'Paid' : inv.status === 'overdue' ? 'Overdue' : 'Pending';
  return { id: inv.id, student: inv.studentName ?? 'Unknown', room: inv.roomBed ?? 'Unknown', dueDate: new Date(inv.dueDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }), status, details: { rent: inv.amount, mess: 0, electricity: 0, other: 0, fine: 0, discount: 0, paid: inv.status === 'paid' ? inv.amount : 0 } };
}
export function filterFees(fees: StudentFee[], query: string, filter: ManagerFinanceFilter) {
  return fees.filter(f => (f.student.toLowerCase().includes(query.toLowerCase()) || f.room.includes(query)) && (filter === 'all' || f.status.toLowerCase() === filter));
}
export function canSettleCash(invoice: EnrichedInvoice | undefined, amount: number, propertyId: string): boolean {
  return !!invoice && invoice.propertyId === propertyId && invoice.status !== 'paid' && Number.isFinite(amount) && amount > 0 && amount === invoice.amount;
}
