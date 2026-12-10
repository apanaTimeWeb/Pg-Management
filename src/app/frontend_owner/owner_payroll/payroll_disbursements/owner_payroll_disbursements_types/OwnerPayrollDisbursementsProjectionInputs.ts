/** Narrow inputs for the existing payroll projection; not a new transport or authorization contract. */
export interface OwnerPayrollDisbursementsStaffProjectionInput<StaffType extends string> {
  user: { name: string; phone?: string };
  profile: { id: string; staffType: StaffType; salary: number };
}

export interface OwnerPayrollDisbursementsPaymentProjectionInput {
  staffId: string;
  ownerId: string;
  month: number;
  year: number;
  isDeleted?: boolean;
}
