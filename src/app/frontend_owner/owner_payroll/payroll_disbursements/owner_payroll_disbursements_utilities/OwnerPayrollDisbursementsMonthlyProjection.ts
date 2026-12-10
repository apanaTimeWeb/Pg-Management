import type { OwnerPayrollDisbursementsStaffProjectionInput, OwnerPayrollDisbursementsPaymentProjectionInput } from '@/app/frontend_owner/owner_payroll/payroll_disbursements/owner_payroll_disbursements_types/OwnerPayrollDisbursementsProjectionInputs';

/** Existing owner/period filter and first matching payment for each staff profile. */
export function OwnerPayrollDisbursementsMonthlyProjection<StaffType extends string, Payment extends OwnerPayrollDisbursementsPaymentProjectionInput>(staffList: OwnerPayrollDisbursementsStaffProjectionInput<StaffType>[], storedPayments: Payment[], ownerId: string, month: number, year: number) {
  const payments = storedPayments
    .filter(p => p.ownerId === ownerId && p.month === month && p.year === year && !p.isDeleted);

  // Merge staff with their payment status
  return staffList.map(member => {
    const payment = payments.find(p => p.staffId === member.profile.id);
    return {
      staff: {
        id: member.profile.id,
        name: member.user.name,
        phone: member.user.phone,
        staffType: member.profile.staffType,
        salary: member.profile.salary
      },
      isPaid: !!payment,
      paymentDetails: payment || null
    };
  });
}
