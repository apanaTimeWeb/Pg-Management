import { AppWindow, Mail, Smartphone, MessageCircle, Bell } from 'lucide-react';
import type { OwnerNotificationChannel } from '../owner_notifications_preferences_types/OwnerNotificationsPreferencesTypes';

/** Original channel labels, icons, descriptions and switch defaults. */
export const NOTIFICATION_CHANNELS: OwnerNotificationChannel[] = [
                { name: 'In-App Notifications', icon: AppWindow, color: 'text-blue-500', desc: 'Receive alerts directly inside the Owner Dashboard.', status: true, locked: true },
                { name: 'Email Alerts', icon: Mail, color: 'text-purple-500', desc: 'Get daily summaries and critical alerts via email.', status: true },
                { name: 'SMS Messages', icon: Smartphone, color: 'text-orange-500', desc: 'Instant text messages for highly critical alerts like Overdue Rent.', status: false },
                { name: 'WhatsApp Notifications', icon: MessageCircle, color: 'text-green-500', desc: 'Automated WhatsApp messages directly to your phone.', status: true },
                { name: 'Push Notifications', icon: Bell, color: 'text-red-500', desc: 'Browser and mobile app push notifications.', status: false },
];
