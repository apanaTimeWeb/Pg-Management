/** List-only phone redaction; never changes the selected record or search input. */
export function maskSuperadminUsersDirectoryPhone(value: string): string {
  if (typeof value !== 'string' || !value.trim()) return '—';
  const digits=value.replace(/\D/g,'');
  return digits.length>4?'•••• '+digits.slice(-4):'••••';
}
