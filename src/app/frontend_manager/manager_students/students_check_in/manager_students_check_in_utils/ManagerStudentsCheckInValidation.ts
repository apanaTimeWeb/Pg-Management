import { CheckinStep1Schema, CheckinStep3Schema, CheckinRoomSchema, CheckinDepositSchema, CheckinAgreementSchema, CheckinCredentialsSchema } from '../manager_students_check_in_schemas/ManagerStudentsCheckInSchemas';
import type { ManagerCheckinFormData } from '../manager_students_check_in_types/ManagerStudentsCheckInTypes';
export function validateCheckinStep(step: number, form: ManagerCheckinFormData): Record<string,string> {
  const result = step === 1 ? CheckinStep1Schema.safeParse({name:form.personal.name.trim(),phone:form.personal.phone.trim()}) : step === 3 ? CheckinStep3Schema.safeParse({parentName:form.parent.name.trim(),parentPhone:form.parent.phone.trim()}) : step === 4 ? CheckinRoomSchema.safeParse(form.room) : step === 6 ? CheckinDepositSchema.safeParse(form.deposit) : step === 7 ? CheckinAgreementSchema.safeParse(form.agreement) : step === 8 ? CheckinCredentialsSchema.safeParse(form.credentials) : null;
  const errors: Record<string,string> = {};
  if (result && !result.success) for (const issue of result.error.issues) errors[String(issue.path[0] ?? 'form')] = issue.message;
  return errors;
}
