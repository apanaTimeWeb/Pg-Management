'use client';

import { useState } from 'react';
import { PROPERTY_DOCS, STUDENT_DOCS } from '../owner_documents_directory_constants/OwnerDocumentsDirectoryConstants';
import type { OwnerDocumentRecord, OwnerDocumentsTab } from '../owner_documents_directory_types/OwnerDocumentsDirectoryTypes';

/** Owns sample lists, tab, search and modal lifetime. Upload prepends a simulated record to the active list; no file or form values are persisted. */
export function useOwnerDocumentsDirectory() {
  const [propertyDocs, setPropertyDocs] = useState<OwnerDocumentRecord[]>(PROPERTY_DOCS);
  const [studentDocs, setStudentDocs] = useState<OwnerDocumentRecord[]>(STUDENT_DOCS);
  const [activeTab, setActiveTab] = useState<OwnerDocumentsTab>('property');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const filteredDocs = (activeTab === 'property' ? propertyDocs : studentDocs).filter((doc) => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (doc.studentName && doc.studentName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const uploadDocument = () => {
    if (activeTab === 'property') {
                  setPropertyDocs([{
                    id: 999 + propertyDocs.length, name: 'New Uploaded Document', type: 'Other', uploadedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), expiryDate: 'N/A', status: 'Pending', fileType: 'pdf'
                  }, ...propertyDocs]);
                } else {
                  setStudentDocs([{
                    id: 999 + studentDocs.length, studentName: 'New Student', name: 'New Uploaded Document', type: 'Other', uploadedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), expiryDate: 'N/A', status: 'Pending', fileType: 'pdf'
                  }, ...studentDocs]);
                }
                setIsModalOpen(false);
  };

  return { activeTab, setActiveTab, searchTerm, setSearchTerm, isModalOpen, setIsModalOpen, filteredDocs, uploadDocument };
}
