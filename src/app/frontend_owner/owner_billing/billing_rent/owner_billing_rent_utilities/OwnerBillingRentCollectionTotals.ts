/** Existing mixed Finance aggregate calculation; no storage access or date filter. */
export function OwnerBillingRentCollectionTotals(payments: { amount: number }[], invoices: { status: string; amount: number }[]) {
  const revenue = payments.reduce((acc, curr) => acc + curr.amount, 0);
  const pendingDues = invoices.filter(i => i.status.toLowerCase() !== 'paid').reduce((acc, curr) => acc + curr.amount, 0);
  return { revenue, pendingDues };
}
