import { MoreVertical, Users, Eye, Download, RefreshCw, Archive } from 'lucide-react';
import type { OwnerDocumentRecord, OwnerDocumentsTab } from '../owner_documents_directory_types/OwnerDocumentsDirectoryTypes';
import { OwnerDocumentsDirectoryFileIcon } from './OwnerDocumentsDirectoryFileIcon';
import { OwnerDocumentsDirectoryStatusBadge } from './OwnerDocumentsDirectoryStatusBadge';

/** Displays original metadata and status. Action buttons have no handlers in the source. */
export function OwnerDocumentsDirectoryCard({ doc, activeTab }: { doc: OwnerDocumentRecord; activeTab: OwnerDocumentsTab }) {
  return (
    <div data-testid={`owner_documents_directory-card-${doc.id}`} className="bg-card rounded-2xl p-5 border border-border/50 shadow-sm hover:shadow-md transition-shadow flex flex-col relative group">
            
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-page rounded-xl border border-border/50">
                  <OwnerDocumentsDirectoryFileIcon fileType={doc.fileType} />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-sm truncate max-w-[180px]">{doc.name}</h3>
                  <span className="text-xs font-semibold text-[#F5A623]">{doc.type}</span>
                </div>
              </div>
              <div className="relative">
                <button data-testid="owner_documents_directory-card-more" className="p-1 text-gray-400 hover:text-primary hover:bg-[var(--bg-overlay)] rounded-lg">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>

            {activeTab === 'student' && doc.studentName && (
              <div className="mb-3 px-3 py-2 bg-purple-50 rounded-lg border border-purple-100">
                <span className="text-xs font-semibold text-purple-600 flex items-center gap-1">
                  <Users className="w-3 h-3" /> {doc.studentName}
                </span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 text-xs mb-5">
              <div className="flex flex-col">
                <span className="text-gray-400 font-semibold mb-0.5">Uploaded On</span>
                <span className="text-secondary font-bold">{doc.uploadedDate}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-400 font-semibold mb-0.5">Expiry Date</span>
                <span className={`font-bold ${doc.status === 'Expired' ? 'text-red-500' : 'text-secondary'}`}>{doc.expiryDate}</span>
              </div>
            </div>

            <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/50">
              <OwnerDocumentsDirectoryStatusBadge status={doc.status} />
              
              <div className="flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg tooltip-trigger" data-testid="owner_documents_directory-card-view" title="View">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg tooltip-trigger" data-testid="owner_documents_directory-card-download" title="Download">
                  <Download className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-orange-600 hover:bg-orange-50 rounded-lg tooltip-trigger" data-testid="owner_documents_directory-card-replace" title="Replace">
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-[var(--text-disabled)] hover:bg-[var(--bg-overlay)] rounded-lg tooltip-trigger" data-testid="owner_documents_directory-card-archive" title="Archive">
                  <Archive className="w-4 h-4" />
                </button>
              </div>
            </div>
            
          </div>
  );
}
