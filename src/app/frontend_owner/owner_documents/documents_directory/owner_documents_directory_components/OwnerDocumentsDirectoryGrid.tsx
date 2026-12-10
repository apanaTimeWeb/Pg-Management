import { FolderOpen } from 'lucide-react';
import type { OwnerDocumentRecord, OwnerDocumentsTab } from '../owner_documents_directory_types/OwnerDocumentsDirectoryTypes';
import { OwnerDocumentsDirectoryCard } from './OwnerDocumentsDirectoryCard';

export function OwnerDocumentsDirectoryGrid({ filteredDocs, activeTab }: { filteredDocs: OwnerDocumentRecord[]; activeTab: OwnerDocumentsTab }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredDocs.map((doc) => <OwnerDocumentsDirectoryCard key={doc.id} doc={doc} activeTab={activeTab} />)}
        
        {filteredDocs.length === 0 && (
          <div data-testid="owner_documents_directory-grid-empty" className="col-span-full py-16 flex flex-col items-center justify-center text-center bg-card rounded-2xl border border-border/50 border-dashed">
            <FolderOpen className="w-12 h-12 text-gray-300 mb-3" />
            <h3 className="font-bold text-primary text-lg">No documents found</h3>
            <p className="text-[var(--text-disabled)] text-sm">Try adjusting your search or upload a new document.</p>
          </div>
        )}
      </div>
  );
}
