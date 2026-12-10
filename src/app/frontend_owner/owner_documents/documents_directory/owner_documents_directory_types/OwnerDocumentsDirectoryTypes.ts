export type OwnerDocumentsTab = 'property' | 'student';
export interface OwnerDocumentRecord {
  id: number;
  name: string;
  type: string;
  uploadedDate: string;
  expiryDate: string;
  status: string;
  fileType: string;
  studentName?: string;
}
