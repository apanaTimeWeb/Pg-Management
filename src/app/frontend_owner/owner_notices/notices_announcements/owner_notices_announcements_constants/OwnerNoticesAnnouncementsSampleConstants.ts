import { Zap, Calendar, Droplet, BellRing, Wrench } from 'lucide-react';
import type { OwnerNoticesAnnouncementsSampleRecord } from '../owner_notices_announcements_types/OwnerNoticesAnnouncementsSampleTypes';

export const OWNER_NOTICES_ANNOUNCEMENTS_SAMPLE: OwnerNoticesAnnouncementsSampleRecord[] = [
  { id: 1, title: 'Electricity Shutdown Notice', type: 'Electricity shutdown', content: 'There will be a planned power outage tomorrow from 10 AM to 2 PM due to transformer maintenance.', audience: 'All Students', date: 'Oct 03, 2026', readStatus: '180 / 210', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-50' },
  { id: 2, title: 'Diwali Holiday Mess Timings', type: 'Holiday', content: 'The mess will be closed for lunch on the day of Diwali. Breakfast and Dinner will be served as usual.', audience: 'All Students', date: 'Oct 01, 2026', readStatus: '205 / 210', icon: Calendar, color: 'text-purple-500', bg: 'bg-purple-50' },
  { id: 3, title: 'Water Pump Repair', type: 'Water issue', content: 'We are experiencing low water pressure on the 3rd floor. Plumber is working on it.', audience: 'Selected Students', date: 'Sep 28, 2026', readStatus: '40 / 45', icon: Droplet, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 4, title: 'Pending Fee Reminder', type: 'Fee reminder', content: 'Gentle reminder to clear your pending dues for October by the 5th to avoid late fines.', audience: 'Selected Students', date: 'Sep 25, 2026', readStatus: '12 / 12', icon: BellRing, color: 'text-red-500', bg: 'bg-red-50' },
  { id: 5, title: 'Kitchen Deep Cleaning', type: 'Maintenance', content: 'Deep cleaning of the kitchen is scheduled for Sunday. Cooks please report at 7 AM.', audience: 'Cooks', date: 'Sep 20, 2026', readStatus: '4 / 4', icon: Wrench, color: 'text-orange-500', bg: 'bg-orange-50' },
];
