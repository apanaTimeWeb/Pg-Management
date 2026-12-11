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
