/** Presentation only: never return an unmasked phone number in a directory row. */
export function maskSensitiveData(value: string | null | undefined): string {
  if (typeof value !== 'string' || !value.trim()) return '–';
  const digits = value.replace(/[^0-9]/g, '');
  return digits.length >= 7 ? '••••••' + digits.slice(-4) : '••••';
}

export function displayValue(value: string | number | null | undefined): string {
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : '–';
  return typeof value === 'string' && value.trim() ? value : '–';
}

export function displayStaffDate(value: string | null | undefined, long = false): string {
  if (!value) return '–';
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '–';
  return date.toLocaleDateString('en-IN', long ? { day: '2-digit', month: 'long', year: 'numeric' } : undefined);
}

/** Local sample IDs only; existing records and display format are preserved. */
export function nextSampleStaffId(rows: readonly { id: string }[]): string {
  const used = new Set(rows.map(row => row.id));
  let candidate = 1;
  while (used.has('EMP-' + candidate)) candidate++;
  return 'EMP-' + candidate;
}
