// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { OwnerBillingRentCollectionTotals } from '@/app/frontend_owner/owner_billing/billing_rent/owner_billing_rent_utilities/OwnerBillingRentCollectionTotals';
import { OwnerAccountingTransactionsExpenseTotal } from '@/app/frontend_owner/owner_accounting/accounting_transactions/owner_accounting_transactions_utilities/OwnerAccountingTransactionsExpenseTotal';

import type { Invoice, Payment, Expense } from '@/app/frontend_owner/owner_lib/owner_api/owner_finance/OwnerTypes';

export function getStats(ownerId: string, propertyId?: string) {
  // Determine relevant properties
  let ownerProps = db.getAll<any>(STORAGE_KEYS.PROPERTIES).filter(p => p.ownerId === ownerId);
  if (propertyId && propertyId !== 'all') {
    ownerProps = ownerProps.filter(p => p.id === propertyId);
  }
  const propIds = ownerProps.map(p => p.id);

  // Sum up data (Using mock logic for now since we don't have full pipelines)
  const invoices = db.getAll<Invoice>(STORAGE_KEYS.INVOICES).filter(i => propIds.includes(i.propertyId) && !i.isDeleted);
  const payments = db.getAll<Payment>(STORAGE_KEYS.PAYMENTS).filter(p => propIds.includes(p.propertyId) && !p.isDeleted);
  const expenses = db.getAll<Expense>(STORAGE_KEYS.EXPENSES).filter(e => propIds.includes(e.propertyId) && !e.isDeleted);

  const { revenue, pendingDues } = OwnerBillingRentCollectionTotals(payments, invoices);
  const totalExpenses = OwnerAccountingTransactionsExpenseTotal(expenses);

  return { revenue, pendingDues, totalExpenses, invoices, payments, expenses };
}
