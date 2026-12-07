// RESPONSIBILITY: Owning capability legacy INR display formatting, preserving the existing format.
export function superadminOwnersDirectoryFormatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}
