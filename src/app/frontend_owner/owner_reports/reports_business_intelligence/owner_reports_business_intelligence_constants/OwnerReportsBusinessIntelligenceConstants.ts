import { Activity, DollarSign, Users, BarChart3, Zap } from 'lucide-react';

export const TABS = [
    { key: 'overview',   label: 'Overview',    icon: Activity },
    { key: 'financial',  label: 'Financial',   icon: DollarSign },
    { key: 'students',   label: 'Students',    icon: Users },
    { key: 'operations', label: 'Operations',  icon: BarChart3 },
    { key: 'bi',         label: 'Business Intelligence', icon: Zap },
] as const;
