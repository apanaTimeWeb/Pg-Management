import type { LeaveStatus } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_types/ManagerStudentsLeavesTypes';
export const getStatusColor = (status: LeaveStatus) => {
    switch (status) {
      case 'Pending': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Approved': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      case 'Active Outing': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Returned': return 'bg-green-100 text-green-700 border-green-200';
      case 'Overdue Return': return 'bg-red-100 text-red-700 border-red-200 animate-pulse';
    }
  };
