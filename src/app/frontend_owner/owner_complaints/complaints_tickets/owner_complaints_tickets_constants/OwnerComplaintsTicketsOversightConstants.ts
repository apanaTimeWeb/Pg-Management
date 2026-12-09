export const PRIORITY_CONFIG: Record<string, { label: string; color: string; bg: string; border: string }> = {
  high:   { label: 'High',   color: 'text-danger',   bg: 'bg-danger-bg',   border: 'border-danger' },
  medium: { label: 'Medium', color: 'text-warning',  bg: 'bg-warning-bg',  border: 'border-warning' },
  low:    { label: 'Low',    color: 'text-success',  bg: 'bg-success-bg',  border: 'border-success' },
};

export const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  open:        { label: 'Open',        color: 'text-danger',   bg: 'bg-danger-bg' },
  in_progress: { label: 'In Progress', color: 'text-warning',  bg: 'bg-warning-bg' },
  resolved:    { label: 'Resolved',    color: 'text-success',  bg: 'bg-success-bg' },
};

export const CATEGORY_LABELS: Record<string, string> = {
  maintenance: 'Maintenance',
  utilities:   'Utilities',
  food:        'Food',
  security:    'Security',
  cleanliness: 'Cleanliness',
  other:       'Other',
};
