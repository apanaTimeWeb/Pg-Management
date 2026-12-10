import type { OwnerDocumentRecord } from '../owner_documents_directory_types/OwnerDocumentsDirectoryTypes';

export const PROPERTY_DOCS: OwnerDocumentRecord[] = [
  { id: 1, name: 'Trade License 2026', type: 'Licenses', uploadedDate: '15 Jan 2026', expiryDate: '31 Dec 2026', status: 'Verified', fileType: 'pdf' },
  { id: 2, name: 'Property Tax Receipt', type: 'Tax documents', uploadedDate: '10 Mar 2026', expiryDate: 'N/A', status: 'Verified', fileType: 'pdf' },
  { id: 3, name: 'Fire Safety NOC', type: 'Licenses', uploadedDate: '01 Apr 2025', expiryDate: '01 Apr 2026', status: 'Expired', fileType: 'pdf' },
  { id: 4, name: 'Building Insurance', type: 'Insurance', uploadedDate: '20 Sep 2026', expiryDate: '19 Sep 2027', status: 'Pending', fileType: 'img' },
  { id: 5, name: 'Rent Agreement (Landlord)', type: 'Agreement', uploadedDate: '01 Jan 2024', expiryDate: '31 Dec 2028', status: 'Verified', fileType: 'pdf' },
];

export const STUDENT_DOCS: OwnerDocumentRecord[] = [
  { id: 101, studentName: 'Aman Singh (101)', name: 'Aadhar Card Front/Back', type: 'ID proof', uploadedDate: '02 Oct 2026', expiryDate: 'N/A', status: 'Verified', fileType: 'img' },
  { id: 102, studentName: 'Aman Singh (101)', name: 'Passport Size Photo', type: 'Photo', uploadedDate: '02 Oct 2026', expiryDate: 'N/A', status: 'Verified', fileType: 'img' },
  { id: 103, studentName: 'Vikram Patel (205)', name: 'Police Verification', type: 'Other', uploadedDate: '10 Aug 2026', expiryDate: '10 Feb 2027', status: 'Verified', fileType: 'pdf' },
  { id: 104, studentName: 'Rahul Kumar (302)', name: 'Student Agreement', type: 'Agreement', uploadedDate: '03 Oct 2026', expiryDate: '02 Oct 2027', status: 'Pending', fileType: 'pdf' },
  { id: 105, studentName: 'Suresh (401)', name: 'Father Aadhar Card', type: 'Guardian documents', uploadedDate: '15 Sep 2026', expiryDate: 'N/A', status: 'Verified', fileType: 'img' },
];
