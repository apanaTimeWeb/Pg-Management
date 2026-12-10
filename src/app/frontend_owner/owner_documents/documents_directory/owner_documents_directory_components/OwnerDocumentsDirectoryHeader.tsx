'use client';

import { FolderOpen, UploadCloud } from 'lucide-react';

export function OwnerDocumentsDirectoryHeader({ onUpload }: { onUpload: () => void }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <FolderOpen className="w-7 h-7 text-[#F5A623]" />
            Document Vault
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Securely manage, verify, and track all PG and Student documents.</p>
        </div>
        
        <button data-testid="owner_documents_directory-header-upload" onClick={onUpload} className="flex items-center justify-center gap-2 bg-[#F5A623] hover:bg-[#e09612] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors">
          <UploadCloud className="w-5 h-5" /> Upload Document
        </button>
      </div>
  );
}
