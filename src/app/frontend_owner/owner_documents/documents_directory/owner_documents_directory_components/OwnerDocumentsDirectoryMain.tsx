'use client';

import { useOwnerDocumentsDirectory } from '../owner_documents_directory_hooks/useOwnerDocumentsDirectory';
import { OwnerDocumentsDirectoryHeader } from './OwnerDocumentsDirectoryHeader';
import { OwnerDocumentsDirectoryUploadModal } from './OwnerDocumentsDirectoryUploadModal';
import { OwnerDocumentsDirectoryFilters } from './OwnerDocumentsDirectoryFilters';
import { OwnerDocumentsDirectoryGrid } from './OwnerDocumentsDirectoryGrid';

/** Composes Document Vault; the hook owns the original local sample state. */
export function OwnerDocumentsDirectoryMain() {
  const { activeTab, setActiveTab, searchTerm, setSearchTerm, isModalOpen, setIsModalOpen, filteredDocs, uploadDocument } = useOwnerDocumentsDirectory();
  return (
    <div className="w-full space-y-6">
      <OwnerDocumentsDirectoryHeader onUpload={() => setIsModalOpen(true)} />
      {isModalOpen && <OwnerDocumentsDirectoryUploadModal activeTab={activeTab} onClose={() => setIsModalOpen(false)} onUpload={uploadDocument} />}
      <OwnerDocumentsDirectoryFilters activeTab={activeTab} setActiveTab={setActiveTab} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <OwnerDocumentsDirectoryGrid filteredDocs={filteredDocs} activeTab={activeTab} />
    </div>
  );
}
