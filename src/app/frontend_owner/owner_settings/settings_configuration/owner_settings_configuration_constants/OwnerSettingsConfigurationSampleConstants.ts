import { Building2, Bed, Wallet, ClipboardCheck, UtensilsCrossed, CalendarClock, Users, Wrench, Bell, ScrollText } from 'lucide-react';

/** Original tab order, labels, icons and legacy palette. */
export const OWNER_SETTINGS_SAMPLE_TABS = [
    { id: 'general', label: 'General Info', icon: Building2, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'rooms', label: 'Room Settings', icon: Bed, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { id: 'fees', label: 'Fee Settings', icon: Wallet, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'admissions', label: 'Admissions', icon: ClipboardCheck, color: 'text-orange-600', bg: 'bg-orange-50' },
    { id: 'mess', label: 'Mess / Food', icon: UtensilsCrossed, color: 'text-red-600', bg: 'bg-red-50' },
    { id: 'leave', label: 'Leave Settings', icon: CalendarClock, color: 'text-teal-600', bg: 'bg-teal-50' },
    { id: 'visitors', label: 'Visitor Settings', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 'complaints', label: 'Complaints SLA', icon: Wrench, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    { id: 'notifications', label: 'Notifications', icon: Bell, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { id: 'rules', label: 'House Rules', icon: ScrollText, color: 'text-pink-600', bg: 'bg-pink-50' },
] as const;
