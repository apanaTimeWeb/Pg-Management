import type { z } from 'zod';
import type { ExpenseFormSchema } from '@/app/frontend_manager/manager_finance/finance_expenses/schemas/manager_finance_expenses.schemas';
export type ExpenseFormData = z.infer<typeof ExpenseFormSchema>;
export interface ExpenseRecord { id: string; propertyId: string; category: string; amount: number; date: string; description: string; recordedBy: string }
export interface ManagerExpensesState {
  expenses: ExpenseRecord[];
  studentCount: number;
  loading: boolean;
  isModalOpen: boolean;
  isSubmitting: boolean;
  currentPage: number;
}
