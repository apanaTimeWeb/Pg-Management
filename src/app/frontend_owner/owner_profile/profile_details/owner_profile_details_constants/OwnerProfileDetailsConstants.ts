import { User, Building, Mail, ShieldCheck, History, Bell, Smartphone } from 'lucide-react';

export const PROFILE_TABS = [
    { id: 'personal', label: 'Personal Information', icon: User, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'pg_info', label: 'PG Information', icon: Building, color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: 'contact', label: 'Contact (Email & Mobile)', icon: Mail, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 'security', label: 'Security & 2FA', icon: ShieldCheck, color: 'text-green-500', bg: 'bg-green-50' },
    { id: 'sessions', label: 'Login History & Sessions', icon: History, color: 'text-teal-500', bg: 'bg-teal-50' },
    { id: 'notifications', label: 'Notification Preferences', icon: Bell, color: 'text-yellow-500', bg: 'bg-yellow-50' },
] as const;

/** Original sample sessions, not live session records. */
export const PROFILE_SESSIONS = [
                    { device: 'MacBook Pro - Chrome', loc: 'Delhi, India', time: 'Active now', icon: History, color: 'text-green-500' },
                    { device: 'iPhone 13 - Safari', loc: 'Delhi, India', time: '2 hours ago', icon: Smartphone, color: 'text-[var(--text-disabled)]' },
                    { device: 'Windows PC - Edge', loc: 'Varanasi, India', time: 'Yesterday', icon: History, color: 'text-[var(--text-disabled)]' },
] as const;
