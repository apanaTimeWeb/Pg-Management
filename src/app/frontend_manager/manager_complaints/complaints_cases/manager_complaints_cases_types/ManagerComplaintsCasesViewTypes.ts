export type ComplaintStatus = 'New' | 'Reviewed' | 'Assigned' | 'In Progress' | 'Resolved' | 'Closed';
export type ComplaintCategory = 'Room' | 'Electrical' | 'Plumbing' | 'Water' | 'Cleaning' | 'Internet' | 'Furniture' | 'Food' | 'Noise' | 'Safety' | 'Other';
export type Priority = 'Low' | 'Medium' | 'High';

export interface Complaint {
  id: string;
  student: string;
  room: string;
  category: ComplaintCategory;
  title: string;
  description: string;
  status: ComplaintStatus;
  priority: Priority;
  assignedTo?: string;
  dateCreated: string;
  comments: { user: string; text: string; time: string; isManager?: boolean }[];
  resolution?: string;
}
