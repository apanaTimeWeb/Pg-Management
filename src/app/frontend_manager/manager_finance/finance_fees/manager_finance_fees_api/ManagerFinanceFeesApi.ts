/** Existing synchronous host service calls. No new endpoint or financial formula. */
import { api } from '@/app/frontend_manager/manager_lib/manager_api/ManagerApi';
import type { EnrichedInvoice } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_types/ManagerFinanceFeesTypes';
import { managerFinanceFeesInvoiceSchema } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_schemas/ManagerFinanceFeesSchemas';
import { canSettleCash } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_utils/ManagerFinanceFeesUtils';
export function listManagerFinanceFees(propertyId: string): EnrichedInvoice[] {
  api.finance.seedMonthlyInvoices(propertyId);
  const invoices = api.finance.listInvoices(propertyId);
  const students = api.managerOperations.listStudents(propertyId) || [];
  return invoices.map(inv => ({ ...inv, studentName: students.find(student => student.profile.id === inv.studentId)?.user?.name || 'Unknown', roomBed: 'Unknown' })).map(inv => managerFinanceFeesInvoiceSchema.parse(inv)).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
export function settleManagerFinanceFeesCash(propertyId: string, actorId: string, invoiceId: string, amount: number): boolean {
  const invoice = api.finance.listInvoices(propertyId).find(inv => inv.id === invoiceId);
  if (!invoice || !canSettleCash(invoice, amount, propertyId)) return false;
  api.finance.recordCashPayment({ propertyId: invoice.propertyId, studentId: invoice.studentId, amount: invoice.amount, method: 'cash' }, actorId, invoice.id);
  return api.finance.listInvoices(propertyId).some(inv => inv.id === invoiceId && inv.status === 'paid');
}
