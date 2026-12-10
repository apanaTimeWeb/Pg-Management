import { Bed, Wallet, Users, UtensilsCrossed, CalendarCheck, Wrench, Package, AlertCircle, ArrowDownRight, TrendingUp } from 'lucide-react';

export const REPORT_TABS = [
    { id: 'occupancy', label: 'Occupancy', icon: Bed, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'financial', label: 'Financial', icon: Wallet, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'student', label: 'Student', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 'mess', label: 'Mess / Food', icon: UtensilsCrossed, color: 'text-orange-600', bg: 'bg-orange-50' },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck, color: 'text-teal-600', bg: 'bg-teal-50' },
    { id: 'complaints', label: 'Complaints', icon: Wrench, color: 'text-red-600', bg: 'bg-red-50' },
    { id: 'inventory', label: 'Inventory', icon: Package, color: 'text-amber-600', bg: 'bg-amber-50' },
   ] as const;

export const OCCUPANCY_STATS = [
{ label: 'Total Capacity', value: '250', color: 'text-primary', bg: 'bg-[var(--bg-overlay)]' },
                { label: 'Occupied', value: '210', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { label: 'Vacant', value: '35', color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Reserved', value: '3', color: 'text-purple-600', bg: 'bg-purple-50' },
                { label: 'Maintenance', value: '2', color: 'text-red-600', bg: 'bg-red-50' },
                { label: 'Occupancy %', value: '84%', color: 'text-[#F5A623]', bg: 'bg-[#F5A623]/10' },
];

export const FINANCIAL_STATS = [
{ label: 'Rent Collection', value: '₹14,50,000', icon: Wallet, color: 'text-emerald-600', trend: 'up' },
                { label: 'Outstanding Dues', value: '₹1,20,000', icon: AlertCircle, color: 'text-red-600', trend: 'down' },
                { label: 'Total Expenses', value: '₹4,80,000', icon: ArrowDownRight, color: 'text-orange-600', trend: 'down' },
                { label: 'Profit Summary', value: '₹9,70,000', icon: TrendingUp, color: 'text-blue-600', trend: 'up' },
];

export const STUDENT_STATS = [
{ label: 'Active', value: '210', bg: 'bg-green-100', color: 'text-green-700' },
                { label: 'New Admissions', value: '12', bg: 'bg-blue-100', color: 'text-blue-700' },
                { label: 'Check-outs', value: '4', bg: 'bg-[var(--bg-overlay)]', color: 'text-secondary' },
                { label: 'Notice Period', value: '5', bg: 'bg-yellow-100', color: 'text-yellow-700' },
                { label: 'Defaulters', value: '3', bg: 'bg-red-100', color: 'text-red-700' },
];

export const MESS_STATS = [
{ label: 'Avg Breakfast', value: '185/day', icon: '🍳', bg: 'bg-orange-50' },
                { label: 'Avg Lunch', value: '140/day', icon: '🍛', bg: 'bg-red-50' },
                { label: 'Avg Dinner', value: '205/day', icon: '🥘', bg: 'bg-yellow-50' },
                { label: 'Monthly Food Exp.', value: '₹2,10,000', icon: '💰', bg: 'bg-emerald-50' },
];

export const COMPLAINTS_STATS = [
{ label: 'Total Raised', value: '45', color: 'text-secondary' },
                { label: 'Resolved', value: '38', color: 'text-green-600' },
                { label: 'Pending', value: '7', color: 'text-orange-600' },
                { label: 'High Priority', value: '2', color: 'text-red-600' },
];
