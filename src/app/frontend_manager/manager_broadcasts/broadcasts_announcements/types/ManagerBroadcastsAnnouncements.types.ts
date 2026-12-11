export type Step = 'create' | 'audience' | 'preview';
export type NoticeType = 'General' | 'Water Shutdown' | 'Electricity Maintenance' | 'Cleaning Schedule' | 'Mess Timing' | 'Room Inspection' | 'Emergency' | 'Critical Policy';
export type Audience = 'All Students' | 'Selected Rooms' | 'Selected Students' | 'Staff' | 'Cooks';

export interface BroadcastMessage {
  id: string;
  type: 'alert' | 'event' | 'maintenance' | 'general';
  title: string;
  message: string;
  target: 'All Students' | 'Building A' | 'Building B' | 'Floor 1';
  date: string;
  time: string;
  author: string;
  status: 'active' | 'scheduled' | 'completed';
}
