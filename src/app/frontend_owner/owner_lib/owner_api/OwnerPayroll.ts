// @ts-nocheck
import { db } from '@/lib/storage/db';
import { OwnerPayrollDisbursementsCreatePayment } from '@/app/frontend_owner/owner_payroll/payroll_disbursements/owner_payroll_disbursements_utilities/OwnerPayrollDisbursementsCreatePayment';
import { OwnerPayrollDisbursementsMonthlyProjection } from '@/app/frontend_owner/owner_payroll/payroll_disbursements/owner_payroll_disbursements_utilities/OwnerPayrollDisbursementsMonthlyProjection';
import { teamApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerTeam';

import type { BaseEntity } from '@/lib/types';

export interface SalaryPayment extends BaseEntity {
  ownerId: string;
  staffId: string;
  staffName: string;
  role: string;
  month: number;
  year: number;
  amount: number;
  status: 'Paid';
  paymentMode: 'UPI' | 'Cash' | 'Bank Transfer';
  transactionId?: string;
  paymentDate: string;
}

export const payrollApi = {
  processPayment: (data: Omit<SalaryPayment, 'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy' | 'isDeleted' | 'status' | 'paymentDate'>) => {
    const payment: SalaryPayment = OwnerPayrollDisbursementsCreatePayment(data);
// @ts-expect-error
    db.insert('spg_salary_payments' as unknown, payment as unknown);

    // Automatically create an Expense for this salary payment
    const { financeApi } = require('./OwnerFinance');
    const { propertiesApi } = require('./OwnerProperties');
    const ownerProps = propertiesApi.listByOwner(data.ownerId);
    if (ownerProps.length > 0) {
      financeApi.createExpense({
        propertyId: ownerProps[0].id, // Assign to first property for now
        category: 'staff_salary',
        amount: data.amount,
// @ts-expect-error
        description: `Salary: ${data.staffName} (${data.role}) - ${new Date(data.year, data.month - 1).toLocaleString('default', { month: 'short', year: 'numeric' })}`
      }, data.ownerId);
    }

    return payment;
  },

  getPayrollStatus: (ownerId: string, month: number, year: number) => {
    // Get all staff members for this owner
    const staffList = teamApi.listByOwner(ownerId);
    
    // Get all payments for this month/year
// @ts-expect-error
    const payments = db.getAll<SalaryPayment>('spg_salary_payments' as unknown);

    return OwnerPayrollDisbursementsMonthlyProjection(staffList, payments, ownerId, month, year);
  }
};
