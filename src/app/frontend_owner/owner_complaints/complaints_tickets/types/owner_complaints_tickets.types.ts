export type OwnerComplaintsTicketsView = 'complaints' | 'assignments' | 'history';
export interface OwnerComplaintsTicketsSampleRow {
  id: string;
  title: string;
  category: string;
  room: string;
  reportedBy: string;
  date: string;
  status: string;
  priority: string;
}
