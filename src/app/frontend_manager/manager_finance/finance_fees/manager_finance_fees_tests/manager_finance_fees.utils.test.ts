import { describe, expect, it } from 'vitest';
import { calculateBalance, calculateTotalDue, canSettleCash, filterFees, mapInvoice } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_utils/ManagerFinanceFeesUtils';
import type { EnrichedInvoice } from '@/app/frontend_manager/manager_finance/finance_fees/manager_finance_fees_types/ManagerFinanceFeesTypes';
const invoice: EnrichedInvoice = { id: 'test-inv', propertyId: 'test-prop', studentId: 'test-student', amount: 8000, status: 'overdue', dueDate: '2026-10-01', month: 'October 2026', createdAt: '2026-10-01', studentName: 'Synthetic student' };
describe('existing fee arithmetic and full cash guard', () => {
  it('retains the original fee and balance formula', () => { const details = { rent: 8000, mess: 3000, electricity: 500, other: 100, fine: 200, discount: 300, paid: 5000 }; expect(calculateTotalDue(details)).toBe(11500); expect(calculateBalance(details)).toBe(6500); });
  it('maps paid invoices without fabricating partial amounts', () => { expect(calculateBalance(mapInvoice({...invoice,status:'paid'}).details)).toBe(0); });
  it('filters by lower-case status and search', () => { expect(filterFees([mapInvoice(invoice)],'synthetic','overdue')).toHaveLength(1); expect(filterFees([mapInvoice(invoice)],'','paid')).toHaveLength(0); });
  it('rejects partial, overpaid, stale paid and foreign-property settlement', () => { expect(canSettleCash(invoice,8000,'test-prop')).toBe(true); for (const amount of [0,2000,9000,Infinity,NaN]) expect(canSettleCash(invoice,amount,'test-prop')).toBe(false); expect(canSettleCash({...invoice,status:'paid'},8000,'test-prop')).toBe(false); expect(canSettleCash(invoice,8000,'other')).toBe(false); });
});
