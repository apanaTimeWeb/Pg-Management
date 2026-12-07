/** Masks a contact number for the sample list only; does not mutate property data. */
export function maskSuperadminPropertiesPortfolioPhone(value: string): string {
  if (typeof value !== 'string' || !value.trim()) return '—';
  const digits = value.replace(/\D/g, '');
  return digits.length > 4 ? '•••• ' + digits.slice(-4) : '••••';
}
