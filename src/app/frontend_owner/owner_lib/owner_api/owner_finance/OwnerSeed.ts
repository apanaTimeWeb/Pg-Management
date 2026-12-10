// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { OwnerAccountingTransactionsFinanceDemoExpenses, createOwnerAccountingTransactionsFinanceDemoExpense } from '@/app/frontend_owner/owner_accounting/accounting_transactions/owner_accounting_transactions_mocks/fixtures/OwnerAccountingTransactionsFinanceDemoExpenses';
import { OwnerBillingRentFinanceDemoPayment, createOwnerBillingRentFinanceDemoBankPayment } from '@/app/frontend_owner/owner_billing/billing_rent/owner_billing_rent_mocks/fixtures/OwnerBillingRentFinanceDemoPayment';
import { OwnerBillingRentFinanceDemoInvoice } from '@/app/frontend_owner/owner_billing/billing_rent/owner_billing_rent_mocks/fixtures/OwnerBillingRentFinanceDemoInvoice';
import { OwnerBillingRentCreateMonthlyInvoice } from '@/app/frontend_owner/owner_billing/billing_rent/owner_billing_rent_utilities/OwnerBillingRentCreateMonthlyInvoice';

import type { Invoice, Payment, Expense } from '@/app/frontend_owner/owner_lib/owner_api/owner_finance/OwnerTypes';

export function seedMocksIfEmpty(ownerId: string) {
  const expenses = db.getAll<Expense>(STORAGE_KEYS.EXPENSES);
  if (expenses.length > 0) return;

  const ownerProps = db.getAll<any>(STORAGE_KEYS.PROPERTIES).filter(p => p.ownerId === ownerId);
  if (ownerProps.length === 0) return;

  const propId = ownerProps[0].id;
  
  // Seed diverse expenses for pie chart
  const dummyExpenses = OwnerAccountingTransactionsFinanceDemoExpenses();

  dummyExpenses.forEach(exp => {
    db.insert(STORAGE_KEYS.EXPENSES, createOwnerAccountingTransactionsFinanceDemoExpense(propId, exp));
  });

  // Seed diverse payments for income metrics
  db.insert(STORAGE_KEYS.PAYMENTS, OwnerBillingRentFinanceDemoPayment(propId));
  db.insert(STORAGE_KEYS.PAYMENTS, createOwnerBillingRentFinanceDemoBankPayment(propId));
  
  // Seed a pending invoice
  db.insert(STORAGE_KEYS.INVOICES, OwnerBillingRentFinanceDemoInvoice(propId));
}

export function seedMonthlyInvoices(propertyId: string) {
  if (!propertyId) return;
  const now = new Date();
  const currentMonthStr = `${now.toLocaleString('default', { month: 'long' })} ${now.getFullYear()}`;
  
  const activeStudents = db.getAll<any>(STORAGE_KEYS.STUDENTS).filter(t => t.propertyId === propertyId && (t.status === 'active' || t.status === 'on_notice') && !t.isDeleted);
  const existingInvoices = db.getAll<Invoice>(STORAGE_KEYS.INVOICES).filter(i => i.propertyId === propertyId && i.month === currentMonthStr && !i.isDeleted);
  
  let createdCount = 0;
  activeStudents.forEach(student => {
    const hasInvoice = existingInvoices.some(i => i.studentId === student.id);
    if (!hasInvoice) {
      let invAmount = student.rentAmount || 0;
      let isDiscounted = false;

      // Apply 20% Referral Discount if applicable
      if (student.pendingReferralRewards && student.pendingReferralRewards > 0) {
        const discount = Math.round(invAmount * 0.20);
        invAmount = invAmount - discount;
        isDiscounted = true;
        
        db.update<any>(STORAGE_KEYS.STUDENTS, student.id, {
          pendingReferralRewards: student.pendingReferralRewards - 1,
          duesAmount: (student.duesAmount || 0) + invAmount,
          updatedAt: now.toISOString()
        });
      } else {
        db.update<any>(STORAGE_KEYS.STUDENTS, student.id, {
          duesAmount: (student.duesAmount || 0) + invAmount,
          updatedAt: now.toISOString()
        });
      }

      db.insert(STORAGE_KEYS.INVOICES, OwnerBillingRentCreateMonthlyInvoice(propertyId, student, invAmount, now, currentMonthStr, isDiscounted));
      createdCount++;
    }
  });
  return createdCount;
}
