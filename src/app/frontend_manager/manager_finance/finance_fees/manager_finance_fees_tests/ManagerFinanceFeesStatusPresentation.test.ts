import { describe, expect, it } from 'vitest';
import { getStatusColor, calculateTotalDue, calculateBalance } from '../manager_finance_fees_utils/ManagerFinanceFeesUtils';
describe('fee status token contract',()=>{
 it('uses semantic surfaces and readable text for existing status labels',()=>{expect(getStatusColor('Overdue')).toBe('bg-danger-bg text-primary-text border-danger');expect(getStatusColor('Pending')).toBe('bg-warning-bg text-primary-text border-warning');expect(getStatusColor('Upcoming')).toBe('bg-info-bg text-primary-text border-info');expect(getStatusColor('Paid')).toBe('bg-success-bg text-primary-text border-success');});
 it('retains existing fee arithmetic',()=>{const details={rent:1000,mess:200,electricity:50,other:30,fine:20,discount:100,paid:500};expect(calculateTotalDue(details)).toBe(1200);expect(calculateBalance(details)).toBe(700);});
});
