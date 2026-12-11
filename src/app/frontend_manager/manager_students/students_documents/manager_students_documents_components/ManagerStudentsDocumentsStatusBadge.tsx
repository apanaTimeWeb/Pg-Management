import type { DocStatus } from '@/app/frontend_manager/manager_students/students_documents/manager_students_documents_types/ManagerStudentsDocumentsTypes';
export function ManagerStudentsDocumentsStatusBadge({ status }: { status: DocStatus }) {
    switch(status) {
      case 'Verified': return <span className="px-2.5 py-1 bg-success-bg text-primary-text rounded-md text-xs font-bold border border-success">Verified</span>;
      case 'Pending': return <span className="px-2.5 py-1 bg-warning-bg text-primary-text rounded-md text-xs font-bold border border-warning">Pending Review</span>;
      case 'Missing': return <span className="px-2.5 py-1 bg-input text-primary-text rounded-md text-xs font-bold border border-border">Missing</span>;
      case 'Correction Requested': return <span className="px-2.5 py-1 bg-danger-bg text-primary-text rounded-md text-xs font-bold border border-danger">Correction Req.</span>;
    }
}
