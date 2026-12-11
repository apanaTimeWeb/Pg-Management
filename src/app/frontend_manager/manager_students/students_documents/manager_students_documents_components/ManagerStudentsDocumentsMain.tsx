'use client';

import React, { useState } from 'react';
import { 
  FolderOpen, Search, Filter, CheckCircle2, AlertTriangle, 
  Eye, Upload, MessageSquare, Trash2, FileText, FileImage, 
  Lock, X, ChevronRight, User
} from 'lucide-react';

import { useManagerStudentsDocuments } from '@/app/frontend_manager/manager_students/students_documents/manager_students_documents_hooks/useManagerStudentsDocuments';
import type { StudentDoc, StudentWithDocs } from '@/app/frontend_manager/manager_students/students_documents/manager_students_documents_types/ManagerStudentsDocumentsTypes';
import { ManagerStudentsDocumentsStatusBadge } from '@/app/frontend_manager/manager_students/students_documents/manager_students_documents_components/ManagerStudentsDocumentsStatusBadge';
import { ManagerStudentsDocumentsViewModal } from '@/app/frontend_manager/manager_students/students_documents/manager_students_documents_components/manager_students_documents_modals/ManagerStudentsDocumentsViewModal';

export default function ManagerStudentsDocumentsMain() {
  const { loading, students, documents, verifyDocument, requestCorrection, addNote } = useManagerStudentsDocuments();
  
  const [selectedStudent, setSelectedStudent] = useState<StudentWithDocs | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal State
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedDocToView, setSelectedDocToView] = useState<StudentDoc | null>(null);

  React.useEffect(() => {
    setSelectedStudent(previous => students.find(student => student.id === previous?.id) ?? students[0] ?? null);
  }, [students]);

  const handleVerify = (docName: string) => {
    verifyDocument(docName);
  };

  const handleRequestCorrection = (docName: string) => {
    const note = window.prompt("Enter reason for correction:");
    if (note) {
      requestCorrection(docName, note);
    }
  };

  const handleAddNote = (docName: string) => {
    const note = window.prompt("Enter note for this document:");
    if (note) {
      addNote(docName, note);
    }
  };

  const openViewModal = (doc: StudentDoc) => {
    if (doc.status === 'Missing') return;
    setSelectedDocToView(doc);
    setViewModalOpen(true);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <FolderOpen className="w-6 h-6"/>
            </div>
            Document Verification
          </h1>
          <p className="text-disabled text-sm mt-1 font-medium">Verify and manage operational documents for students.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        
        {/* Student List Sidebar */}
        <div className="lg:col-span-1 bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col min-h-0">
          <div className="p-4 border-b border-border/50 bg-page/30 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
              <input aria-label="Search student..." 
                type="text" 
                placeholder="Search student..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {loading || students.length === 0 ? (
              <div className="flex justify-center p-4">
                {loading ? <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div> : <div className="text-secondary text-sm">No students found</div>}
              </div>
            ) : (
              students.map(student => {
                if (searchTerm && !student.name.toLowerCase().includes(searchTerm.toLowerCase())) return null;
                return (
                  <div 
                    key={student.id}
                    onClick={() => setSelectedStudent(student)}
                    className={`p-3 rounded-xl cursor-pointer transition-all ${
                      selectedStudent?.id === student.id 
                        ? 'bg-indigo-50 border border-indigo-200 shadow-sm' 
                        : 'bg-transparent border border-transparent hover:bg-page/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">{student.name}</h4>
                      <span className="text-xs font-bold text-secondary bg-page px-2 py-0.5 rounded border border-border">Rm: {student.room}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className={`text-[10px] font-black uppercase tracking-wider ${
                        student.status === 'All Verified' ? 'text-green-600' : 
                        student.status === 'Action Required' ? 'text-red-600' : 'text-orange-600'
                      }`}>
                        {student.status}
                      </span>
                      <span className="text-[11px] font-medium text-secondary">{student.docsCount}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Document View Area */}
        <div className="lg:col-span-3 bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col min-h-0">
          
          {!selectedStudent ? (
            <div className="flex-1 flex items-center justify-center p-8 text-center text-secondary">
              Select a student to view documents
            </div>
          ) : (
            <>
              {/* Header Info */}
              <div className="p-5 border-b border-border/50 bg-page/30 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 border border-indigo-200">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-primary">{selectedStudent.name} <span className="text-sm font-bold text-secondary ml-2">ID: {selectedStudent.id}</span></h2>
                    <p className="text-sm text-secondary font-medium">Room {selectedStudent.room} • Documents for Verification</p>
                  </div>
                </div>
                
                <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md transition-all">
                  <Upload className="w-4 h-4" /> Upload Other Doc
                </button>
              </div>

          {/* Documents Table */}
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-page/50 border-b border-border/50 sticky top-0 z-10">
                  <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Document Type</th>
                  <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Status</th>
                  <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Last Updated / Notes</th>
                  <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {documents.map((doc, idx) => (
                  <tr key={idx} className="border-b border-border/30 hover:bg-page/40 transition-colors group">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${doc.type === 'Photo' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                          {doc.type === 'Photo' ? <FileImage className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                        </div>
                        <div>
                          <p className="font-bold text-primary">{doc.type}</p>
                          <p className="text-xs text-secondary mt-0.5">{doc.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <ManagerStudentsDocumentsStatusBadge status={doc.status} />
                    </td>
                    <td className="py-4 px-6 max-w-[200px]">
                      {doc.date && <p className="text-xs font-bold text-secondary mb-1">{doc.date}</p>}
                      {doc.note && (
                        <div className="flex items-start gap-1.5 p-2 bg-orange-50 border border-orange-100 rounded-lg text-xs text-orange-800 line-clamp-2" title={doc.note}>
                          <MessageSquare className="w-3 h-3 mt-0.5 shrink-0" />
                          <span>{doc.note}</span>
                        </div>
                      )}
                      {!doc.date && !doc.note && <span className="text-secondary/50 text-xs italic">No data</span>}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-2">
                        {/* View Action */}
                        <button 
                          onClick={() => openViewModal(doc)}
                          disabled={doc.status === 'Missing'}
                          className="p-2 bg-card border border-border/60 text-secondary hover:text-indigo-600 hover:border-indigo-200 rounded-lg shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          title="View Document" aria-label="View Document"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        
                        {/* Verify Action */}
                        <button 
                          onClick={() => handleVerify(doc.name)}
                          disabled={doc.status === 'Verified' || doc.status === 'Missing'}
                          className="p-2 bg-card border border-border/60 text-secondary hover:text-green-600 hover:border-green-200 rounded-lg shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Mark as Verified" aria-label="Mark as Verified"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        
                        {/* Request Correction Action */}
                        <button 
                          onClick={() => handleRequestCorrection(doc.name)}
                          disabled={doc.status === 'Missing'}
                          className="p-2 bg-card border border-border/60 text-secondary hover:text-orange-600 hover:border-orange-200 rounded-lg shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Request Correction" aria-label="Request Correction"
                        >
                          <AlertTriangle className="w-4 h-4" />
                        </button>
                        
                        {/* Upload Missing Action */}
                        {doc.status === 'Missing' && (
                          <button 
                            className="p-2 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 rounded-lg shadow-sm transition-all"
                            title="Upload Document" aria-label="Upload Document"
                          >
                            <Upload className="w-4 h-4" />
                          </button>
                        )}
                        
                        {/* Add Note Action */}
                        <button 
                          onClick={() => handleAddNote(doc.name)}
                          className="p-2 bg-card border border-border/60 text-secondary hover:text-primary rounded-lg shadow-sm transition-all"
                          title="Add Note" aria-label="Add Note"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        
                        {/* Delete Action (Restricted) */}
                        <button 
                          className="p-2 bg-gray-50 border border-gray-200 text-gray-400 rounded-lg cursor-not-allowed group relative"
                        >
                          <Trash2 className="w-4 h-4" />
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-800/80 rounded p-0.5">
                            <Lock className="w-3 h-3 text-white" />
                          </div>
                          
                          {/* Tooltip */}
                          <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-gray-800 text-white text-xs font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 shadow-xl pointer-events-none">
                            Deletion restricted to Admin/Owner only.
                          </div>
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
            </>
          )}
        </div>
      </div>

      <ManagerStudentsDocumentsViewModal viewModalOpen={viewModalOpen} selectedDocToView={selectedDocToView} selectedStudent={selectedStudent} setViewModalOpen={setViewModalOpen} handleRequestCorrection={handleRequestCorrection} handleVerify={handleVerify} />

    </div>
  );
}