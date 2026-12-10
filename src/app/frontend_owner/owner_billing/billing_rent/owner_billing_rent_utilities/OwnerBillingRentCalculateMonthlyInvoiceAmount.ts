/** Original monthly rent calculation; retain loose stored fields and coercion, not a new billing contract. */
export function OwnerBillingRentCalculateMonthlyInvoiceAmount(student: { rentAmount?: any; pendingReferralRewards?: any }) {
  let invAmount = student.rentAmount || 0;
  let isDiscounted = false;

  // Apply 20% Referral Discount if applicable
  if (student.pendingReferralRewards && student.pendingReferralRewards > 0) {
    const discount = Math.round(invAmount * 0.20);
    invAmount = invAmount - discount;
    isDiscounted = true;
  }
  return { invAmount, isDiscounted };
}
