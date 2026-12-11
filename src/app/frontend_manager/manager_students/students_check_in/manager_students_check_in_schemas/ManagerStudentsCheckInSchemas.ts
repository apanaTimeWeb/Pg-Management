import { z } from 'zod';

// Per-step Zod validation schemas (used in useManagerStudentsCheckInForm handleNext)
export const CheckinStep1Schema = z.object({
  name: z.string().min(1, 'Full Name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
});
export const CheckinStep3Schema = z.object({
  parentName: z.string().min(1, 'Parent Name is required'),
  parentPhone: z.string().min(10, 'Valid parent phone is required'),
});

// Validation for fields already present in the legacy wizard; no new backend contract.
export const CheckinRoomSchema = z.object({ bedId: z.string().min(1, 'Select a vacant bed'), roomId: z.string().min(1, 'Select a room') });
export const CheckinDepositSchema = z.object({
  rentAmount: z.string().refine(v => v.trim() !== '' && Number.isSafeInteger(Number(v)) && Number(v) >= 0 && /^\d+$/.test(v.trim()), 'Enter a non-negative whole-number rent'),
  stayDuration: z.enum(['1','2','3','4','5','6','9','12']),
  type: z.enum(['normal','zero_deposit']),
  loanPartner: z.string(),
}).refine(v => v.type !== 'zero_deposit' || v.loanPartner.trim() !== '', {path:['loanPartner'],message:'Select a loan partner'});
export const CheckinAgreementSchema = z.object({ accepted: z.literal(true, {error:'Agreement acceptance is required'}) });
export const CheckinCredentialsSchema = z.object({password:z.string().trim().min(1,'Temporary password is required')});
