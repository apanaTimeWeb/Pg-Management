import type { LeaveStatus } from '@/app/frontend_manager/manager_students/students_leaves/manager_students_leaves_types/ManagerStudentsLeavesTypes';
export const getStatusColor = (status: LeaveStatus) => {
    switch (status) {
      case 'Pending': return 'bg-warning-bg text-primary-text border-warning';
      case 'Approved': return 'bg-info-bg text-primary-text border-info';
      case 'Rejected': return 'bg-danger-bg text-primary-text border-danger';
      case 'Active Outing': return 'bg-purple-bg text-primary-text border-purple';
      case 'Returned': return 'bg-success-bg text-primary-text border-success';
      case 'Overdue Return': return 'bg-danger-bg text-primary-text border-danger animate-pulse';
    }
  };
