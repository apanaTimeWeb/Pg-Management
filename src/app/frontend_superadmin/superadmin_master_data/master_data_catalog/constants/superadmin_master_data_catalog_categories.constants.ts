import {Building2, LayoutGrid, Bed, Wifi, GraduationCap, FileText, FileBadge, Receipt, CreditCard, AlertTriangle, Wrench, CalendarOff, UserPlus, Utensils, IndianRupee, Bell} from 'lucide-react';
export const SuperadminMasterDataCatalogCategories=[
    { id: 'pgTypes', label: 'PG Types', icon: Building2, color: 'text-info' },
    { id: 'roomTypes', label: 'Room Types', icon: LayoutGrid, color: 'text-success' },
    { id: 'bedTypes', label: 'Bed Types', icon: Bed, color: 'text-purple' },
    { id: 'facilities', label: 'Room Facilities', icon: Wifi, color: 'text-theme-primary' },
    { id: 'studentCat', label: 'Student Categories', icon: GraduationCap, color: 'text-warning' },
    { id: 'docTypes', label: 'Document Types', icon: FileText, color: 'text-danger' },
    { id: 'idProofTypes', label: 'ID Proof Types', icon: FileBadge, color: 'text-info' },
    { id: 'feeTypes', label: 'Fee Types', icon: Receipt, color: 'text-success' },
    { id: 'paymentModes', label: 'Payment Modes', icon: CreditCard, color: 'text-purple' },
    { id: 'complaints', label: 'Complaint Categories', icon: AlertTriangle, color: 'text-danger' },
    { id: 'maintenance', label: 'Maintenance Categories', icon: Wrench, color: 'text-warning' },
    { id: 'leaveTypes', label: 'Leave Types', icon: CalendarOff, color: 'text-info' },
    { id: 'visitorTypes', label: 'Visitor Types', icon: UserPlus, color: 'text-success' },
    { id: 'mealTypes', label: 'Meal Types', icon: Utensils, color: 'text-theme-primary' },
    { id: 'expenses', label: 'Expense Categories', icon: IndianRupee, color: 'text-danger' },
    { id: 'notifications', label: 'Notification Types', icon: Bell, color: 'text-warning' },
  ] as const;
