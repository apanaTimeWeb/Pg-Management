// RESPONSIBILITY: Owning capability legacy INR display formatting, preserving the existing format.
export function superadminOwnersDirectoryFormatCurrency(amount: number, locale = 'en-IN'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}
