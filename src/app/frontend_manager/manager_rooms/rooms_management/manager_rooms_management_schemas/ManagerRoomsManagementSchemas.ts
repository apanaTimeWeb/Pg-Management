import { z } from 'zod';
/** Validate the existing mapped room view model; this is not a backend response contract. */
export const managerRoomsManagementSchema = z.array(z.object({
  id: z.string(), roomNumber: z.string(), floor: z.string(), building: z.string(), roomType: z.string(), capacity: z.number(), beds: z.array(z.object({ id: z.string(), bedName: z.string(), status: z.enum(['Available', 'Reserved', 'Occupied', 'Maintenance', 'Blocked']), student: z.string().optional(), studentId: z.string().optional(), rent: z.number() })),
}));
