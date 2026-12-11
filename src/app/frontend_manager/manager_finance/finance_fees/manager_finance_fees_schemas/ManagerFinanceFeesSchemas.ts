import { z } from 'zod';
/** Runtime validation of the existing invoice view fields, not a new HTTP contract. */
export const managerFinanceFeesInvoiceSchema = z.object({ id: z.string(), propertyId: z.string(), studentId: z.string(), amount: z.number().finite().nonnegative(), status: z.enum(['paid','pending','overdue']), dueDate: z.string(), month: z.string(), createdAt: z.string(), studentName: z.string().optional(), roomBed: z.string().optional() });
