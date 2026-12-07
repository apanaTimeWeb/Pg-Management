// Source-backed sample shapes; not a production ticket API or authorization contract.
export interface SuperadminTicketsHelpdeskPreviewRecord {
  id: string;
  subject: string;
  category: string;
  priority: string;
  status: string;
  user: string;
  date: string;
}
export interface SuperadminTicketsHelpdeskPreviewInput {
  tickets?: readonly SuperadminTicketsHelpdeskPreviewRecord[];
  stats?: readonly { label: string; value: string; color: string; bg: string }[];
}
