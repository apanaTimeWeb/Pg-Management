'use client';

import { UploadCloud } from 'lucide-react';
import type { OwnerDocumentsTab } from '../owner_documents_directory_types/OwnerDocumentsDirectoryTypes';

/** Original uncontrolled form and simulated upload; student input appears only on the student tab. */
export function OwnerDocumentsDirectoryUploadModal({ activeTab, onClose, onUpload }: { activeTab: OwnerDocumentsTab; onClose: () => void; onUpload: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-border/50 flex items-center justify-between bg-[#1A3A5C] text-white">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <UploadCloud className="w-5 h-5 text-blue-400" /> Upload Document
              </h2>
              <button data-testid="owner_documents_directory-uploadmodal-close" onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">X</button>
            </div>
            <div className="p-6 space-y-4 bg-page/50">
               <div>
                <label className="block text-xs font-bold text-secondary uppercase mb-2">Document Name</label>
                <input data-testid="owner_documents_directory-uploadmodal-name" type="text" placeholder="e.g. Electricity Bill" className="w-full px-4 py-2 bg-card border border-border rounded-xl focus:outline-none focus:border-[#F5A623] text-sm font-bold text-primary" />
              </div>
              <div>
                <label className="block text-xs font-bold text-secondary uppercase mb-2">Document Type</label>
                <select data-testid="owner_documents_directory-uploadmodal-type" className="w-full px-4 py-2 bg-card border border-border rounded-xl focus:outline-none focus:border-[#F5A623] text-sm font-bold text-primary">
                  <option>Licenses</option>
                  <option>Agreement</option>
                  <option>ID proof</option>
                  <option>Other</option>
                </select>
              </div>
              {activeTab === 'student' && (
                <div>
                  <label className="block text-xs font-bold text-secondary uppercase mb-2">Student Name & ID</label>
                  <input data-testid="owner_documents_directory-uploadmodal-student" type="text" placeholder="e.g. Aman Singh (101)" className="w-full px-4 py-2 bg-card border border-border rounded-xl focus:outline-none focus:border-[#F5A623] text-sm font-bold text-primary" />
                </div>
              )}
            </div>
            <div className="p-5 border-t border-border/50 bg-card flex justify-end gap-3">
              <button data-testid="owner_documents_directory-uploadmodal-cancel" onClick={onClose} className="px-5 py-2 bg-[var(--bg-overlay)] text-secondary rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancel</button>
              <button data-testid="owner_documents_directory-uploadmodal-submit" onClick={onUpload} className="px-5 py-2 bg-[#F5A623] text-white rounded-xl font-bold">Upload</button>
            </div>
          </div>
        </div>
  );
}
