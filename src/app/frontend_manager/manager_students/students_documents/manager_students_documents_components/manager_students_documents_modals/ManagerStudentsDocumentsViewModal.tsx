'use client';
import { FileImage, FileText, User, X, CheckCircle2 } from 'lucide-react';
import type { StudentDoc, StudentWithDocs } from '@/app/frontend_manager/manager_students/students_documents/manager_students_documents_types/ManagerStudentsDocumentsTypes';
import { ManagerStudentsDocumentsStatusBadge } from '@/app/frontend_manager/manager_students/students_documents/manager_students_documents_components/ManagerStudentsDocumentsStatusBadge';
export function ManagerStudentsDocumentsViewModal({ viewModalOpen, selectedDocToView, selectedStudent, setViewModalOpen, handleRequestCorrection, handleVerify }: { viewModalOpen: boolean; selectedDocToView: StudentDoc | null; selectedStudent: StudentWithDocs | null; setViewModalOpen: (open: boolean) => void; handleRequestCorrection: (name: string) => void; handleVerify: (name: string) => void }) {
return <>

      {viewModalOpen && selectedDocToView && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div role="dialog" aria-label="Document preview" className="bg-card w-full max-w-4xl max-h-[calc(100dvh-2rem)] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-4 border-b border-border/50 bg-page/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                  {selectedDocToView.type === 'Photo' ? <FileImage className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-black text-primary">{selectedDocToView.type}</h3>
                  <p className="text-xs font-bold text-secondary">{selectedDocToView.name} • {selectedStudent.name}</p>
                </div>
                <div className="ml-4">
                  <ManagerStudentsDocumentsStatusBadge status={selectedDocToView.status} />
                </div>
              </div>
              <button 
                aria-label="Close document preview" onClick={() => setViewModalOpen(false)}
                className="p-2 text-secondary hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Body - Document Viewer Placeholder */}
            <div className="flex-1 bg-page p-3 sm:p-6 flex flex-col items-center justify-start min-h-0 overflow-y-auto relative">
              
              <div className="w-full max-w-2xl bg-card aspect-[1/1.4] shrink-0 rounded-lg shadow-sm border border-border flex items-center justify-center relative overflow-hidden">
                {/* Watermark / Placeholder styling */}
                <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none">
                  <div className="rotate-[-45deg] text-6xl font-black whitespace-nowrap">SMART PG SECURE</div>
                </div>
                
                <div className="text-center p-8">
                  {selectedDocToView.type === 'Photo' ? (
                    <div className="w-48 h-48 bg-page rounded-full mx-auto mb-4 border-4 border-border shadow-md flex items-center justify-center overflow-hidden">
                      <User className="w-20 h-20 text-secondary" />
                    </div>
                  ) : (
                    <FileText className="w-24 h-24 text-secondary/40 mx-auto mb-4" />
                  )}
                  <h4 className="text-xl font-bold text-primary">Document Preview</h4>
                  <p className="text-secondary mt-2 max-w-sm mx-auto">This is a secure preview of the document. The original file is encrypted and stored securely.</p>
                </div>
              </div>

            </div>

            {/* Modal Footer - Actions */}
            <div className="p-4 border-t border-border/50 bg-card flex flex-wrap gap-3 items-center justify-between shrink-0">
              <button 
                onClick={() => {
                  handleRequestCorrection(selectedDocToView.name);
                  setViewModalOpen(false);
                }}
                className="px-5 py-2.5 bg-orange-50 text-orange-600 hover:bg-orange-100 font-bold rounded-xl text-sm transition-colors"
              >
                Request Correction
              </button>
              
              <div className="flex flex-wrap items-center gap-3">
                <button 
                  onClick={() => setViewModalOpen(false)}
                  className="px-5 py-2.5 bg-page text-secondary border border-border/60 hover:text-primary hover:bg-page/80 font-bold rounded-xl text-sm transition-colors"
                >
                  Close
                </button>
                <button 
                  onClick={() => {
                    handleVerify(selectedDocToView.name);
                    setViewModalOpen(false);
                  }}
                  disabled={selectedDocToView.status === 'Verified'}
                  className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" /> Verify Document
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
</>;
}
