'use client';

import React, { useState } from 'react';
import { UserPlus, Search, Phone } from 'lucide-react';

import { useManagerPropertyContext } from '@/app/frontend_manager/manager_components/ManagerPropertyContext';
import { useManagerAdmissions } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_hooks/useManagerAdmissionsApplications';
import type { AdmissionCandidate, AdmissionStage } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_types/ManagerAdmissionsApplicationsTypes';
import { getStageColor } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_utils/ManagerAdmissionsApplicationsUtils';
import { ManagerAdmissionsApplicationsDetails } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_components/ManagerAdmissionsApplicationsDetails';
import { ManagerAdmissionsApplicationsNewEnquiryModal } from '@/app/frontend_manager/manager_admissions/admissions_applications/manager_admissions_applications_components/manager_admissions_applications_modals/ManagerAdmissionsApplicationsNewEnquiryModal';

export default function ManagerAdmissionsMain({ initialStage = 'All' }: { initialStage?: 'All' | AdmissionStage }) {
  const { selectedPropertyId, loading: ctxLoading } = useManagerPropertyContext();
  const { candidates, loading } = useManagerAdmissions(selectedPropertyId, ctxLoading);
  
  const [localCandidates, setLocalCandidates] = useState<AdmissionCandidate[]>([]);
  const [selectedCandidate, setSelectedCandidate] = useState<AdmissionCandidate | null>(null);
  
  // Sync hook data to local state for optimistic updates
  React.useEffect(() => {
    setLocalCandidates(candidates);
    setSelectedCandidate(previous => candidates.find(c => c.id === previous?.id) ?? candidates[0] ?? null);
  }, [candidates]);

  const [filterStage, setFilterStage] = useState<'All' | AdmissionStage>(initialStage);
  React.useEffect(() => { setFilterStage(initialStage); }, [initialStage]);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);

  const filteredCandidates = localCandidates.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.mobile.includes(searchTerm);
    const matchesStage = filterStage === 'All' || c.stage === filterStage;
    return matchesSearch && matchesStage;
  });

  if (loading || ctxLoading) {
    return <div className="p-8 flex items-center justify-center min-h-[50vh]"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  const handleUpdateStage = (newStage: AdmissionStage) => {
    setLocalCandidates(prev => prev.map(c => c.id === selectedCandidate?.id ? { ...c, stage: newStage } : c));
    setSelectedCandidate(prev => prev ? { ...prev, stage: newStage } : null);
  };

  const handleDocumentVerify = () => {
    setLocalCandidates(prev => prev.map(c => c.id === selectedCandidate?.id ? { ...c, documentsStatus: 'Verified' } : c));
    setSelectedCandidate(prev => prev ? { ...prev, documentsStatus: 'Verified' } : null);
  };

  const handleAllocateRoom = () => {
    const rm = prompt("Enter Room Number (e.g. 102):");
    const bd = prompt("Enter Bed Number (e.g. A):");
    if(rm && bd) {
      setLocalCandidates(prev => prev.map(c => c.id === selectedCandidate?.id ? { ...c, assignedRoom: rm, assignedBed: bd } : c));
      setSelectedCandidate(prev => prev ? { ...prev, assignedRoom: rm, assignedBed: bd } : null);
    }
  };

  const handleNewEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryModalOpen(false);
    alert('New enquiry recorded successfully!');
  };

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <UserPlus className="w-6 h-6"/>
            </div>
            Admission Pipeline
          </h1>
          <p className="text-disabled text-sm mt-1 font-medium">Process enquiries to final admissions operationally.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setEnquiryModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all"
          >
            <UserPlus className="w-4 h-4" /> New Enquiry
          </button>
        </div>
      </div>

      <div className="bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col flex-1 min-h-0 overflow-hidden">
        
        {/* Top Filters */}
        <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page/30 shrink-0">
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1 sm:pb-0">
            {['All', 'Enquiry', 'Application', 'Verification', 'Approved', 'Waiting List', 'Rejected'].map(stage => (
              <button 
                key={stage}
                onClick={() => setFilterStage(stage as 'All' | AdmissionStage)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                  filterStage === stage 
                    ? 'bg-indigo-600 text-white border-indigo-600' 
                    : 'bg-card text-secondary border-border/60 hover:border-indigo-300'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
          
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
            <input aria-label="Search candidate..." 
              type="text" 
              placeholder="Search candidate..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 min-h-0 overflow-hidden">
          
          {/* Left Side: List */}
          <div className="lg:w-1/3 border-r border-border/50 flex flex-col min-h-0">
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredCandidates.map(c => (
                <div 
                  key={c.id}
                  onClick={() => setSelectedCandidate(c)}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    selectedCandidate?.id === c.id 
                      ? 'bg-indigo-50 border border-indigo-200 shadow-sm' 
                      : 'bg-transparent border border-transparent hover:bg-page/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-primary truncate">{c.name}</h4>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${getStageColor(c.stage)}`}>
                      {c.stage}
                    </span>
                  </div>
                  <p className="text-[11px] text-secondary truncate flex items-center gap-1.5"><Phone className="w-3 h-3"/> {c.mobile}</p>
                  <p className="text-[10px] text-secondary mt-1 flex items-center justify-between">
                    <span>Pref: {c.preferredRoomType}</span>
                    <span>{c.date}</span>
                  </p>
                </div>
              ))}
              {filteredCandidates.length === 0 && (
                <div className="text-center p-8 text-secondary text-sm">No candidates found in this stage.</div>
              )}
            </div>
          </div>

          {selectedCandidate ? (
            <ManagerAdmissionsApplicationsDetails selectedCandidate={selectedCandidate} handleUpdateStage={handleUpdateStage} handleDocumentVerify={handleDocumentVerify} handleAllocateRoom={handleAllocateRoom} />
          ) : (
            <div className="flex-1 p-8 text-center text-secondary">Select a candidate to view admission details.</div>
          )}
        </div>
      </div>

      <ManagerAdmissionsApplicationsNewEnquiryModal enquiryModalOpen={enquiryModalOpen} setEnquiryModalOpen={setEnquiryModalOpen} handleNewEnquiry={handleNewEnquiry} />

    </div>
  );
}
