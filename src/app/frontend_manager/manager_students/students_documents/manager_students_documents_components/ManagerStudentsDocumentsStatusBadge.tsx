import type { DocStatus } from '@/app/frontend_manager/manager_students/students_documents/manager_students_documents_types/ManagerStudentsDocumentsTypes';
export function ManagerStudentsDocumentsStatusBadge({ status }: { status: DocStatus }) {
    switch(status) {
      case 'Verified': return <span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-md text-xs font-bold border border-green-200">Verified</span>;
      case 'Pending': return <span className="px-2.5 py-1 bg-orange-100 text-orange-700 rounded-md text-xs font-bold border border-orange-200">Pending Review</span>;
      case 'Missing': return <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-bold border border-gray-200">Missing</span>;
      case 'Correction Requested': return <span className="px-2.5 py-1 bg-red-100 text-red-700 rounded-md text-xs font-bold border border-red-200">Correction Req.</span>;
    }
}
