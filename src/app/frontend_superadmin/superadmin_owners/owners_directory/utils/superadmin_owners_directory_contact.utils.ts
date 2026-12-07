/** List-only presentation redaction. The source record and detail access are unchanged. */
export function maskSuperadminOwnersDirectoryPhone(value: string): string {
  if (typeof value !== 'string' || !value.trim()) return '—';
  const digits=value.replace(/\D/g,'');
  return digits.length>4?'•••• '+digits.slice(-4):'••••';
}

/** Never render a full email from a list; malformed addresses reveal no raw value. */
export function maskSuperadminOwnersDirectoryEmail(value: string): string {
  if (typeof value !== 'string' || !value.trim()) return '—';
  const match=/^([^@\s]+)@([^@\s]+)$/.exec(value.trim());
  return match ? '••••@'+match[2] : '••••';
}
