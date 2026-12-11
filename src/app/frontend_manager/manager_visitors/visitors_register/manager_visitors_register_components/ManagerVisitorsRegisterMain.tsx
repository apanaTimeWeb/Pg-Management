'use client';

import React, { useState } from 'react';
import { 
  Users, Search, Plus, CheckCircle2, UserPlus, LogIn, LogOut, 
  X, MapPin, Phone, User, Clock, ShieldAlert, ArrowRight, FileText 
} from 'lucide-react';

import { useManagerVisitorsRegister, type Visitor, type VisitorStatus } from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_hooks/useManagerVisitorsRegister';
import ManagerVisitorsRegisterHeader from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_components/ManagerVisitorsRegisterHeader';
import ManagerVisitorsRegisterList from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_components/ManagerVisitorsRegisterList';
import ManagerVisitorsRegisterDetails from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_components/ManagerVisitorsRegisterDetails';
import ManagerVisitorsRegisterHistory from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_components/ManagerVisitorsRegisterHistory';
import ManagerVisitorsRegisterAddModal from '@/app/frontend_manager/manager_visitors/visitors_register/manager_visitors_register_components/ManagerVisitorsRegisterAddModal';

export default function ManagerVisitorsRegisterMain() {
  const { loading, visitors, updateVisitorStatus } = useManagerVisitorsRegister();
  
  const [selectedVisitor, setSelectedVisitor] = useState<Visitor | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | VisitorStatus>('All');
  const [activeTab, setActiveTab] = useState<'today' | 'history'>('today');
  const [addModalOpen, setAddModalOpen] = useState(false);

  React.useEffect(() => {
    if (visitors.length > 0 && !selectedVisitor) {
      setSelectedVisitor(visitors[0] ?? null);
    }
  }, [visitors, selectedVisitor]);

  const filteredVisitors = visitors.filter(v => {
    const matchesSearch = v.visitorName.toLowerCase().includes(searchTerm.toLowerCase()) || v.student.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || v.status === filterStatus;
    // For today tab, show all except maybe past days (mocked as all being today here)
    // For history, show all (in a real app, history would fetch past records)
    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = (status: VisitorStatus) => {
    if (selectedVisitor) {
      updateVisitorStatus(selectedVisitor.id, status);
      const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setSelectedVisitor(prev => {
        if (!prev) return null;
        if (status === 'Inside' && !prev.entryTime) {
          return { ...prev, status, entryTime: timeNow };
        }
        if (status === 'Exit' && !prev.exitTime) {
          return { ...prev, status, exitTime: timeNow };
        }
        return { ...prev, status };
      });
    }
  };

  const getStatusColor = (status: VisitorStatus) => {
    switch (status) {
      case 'Request': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Approved': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Inside': return 'bg-green-100 text-green-700 border-green-200';
      case 'Exit': return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };



  const handleAddVisitor = (e: React.FormEvent) => {
    e.preventDefault();
    setAddModalOpen(false);
    alert('Visitor added successfully (Mock)');
  };

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
<ManagerVisitorsRegisterHeader setAddModalOpen={setAddModalOpen} />

      <div className="bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col flex-1 min-h-0 overflow-hidden">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 p-2 border-b border-border/50 bg-page/30 shrink-0">
          <button 
            onClick={() => setActiveTab('today')}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${activeTab === 'today' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            Today&apos;s Visitors
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${activeTab === 'history' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            Student-wise History
          </button>
        </div>

        {activeTab === 'today' && (
          <div className="flex flex-col lg:flex-row flex-1 min-h-0 overflow-hidden">
            
            {/* Left Side: List */}
<ManagerVisitorsRegisterList {...{ loading, visitors, filteredVisitors, selectedVisitor, filterStatus, setFilterStatus, searchTerm, setSearchTerm, setSelectedVisitor, getStatusColor }} />
<ManagerVisitorsRegisterDetails {...{ selectedVisitor, getStatusColor, handleUpdateStatus }} />

          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
<ManagerVisitorsRegisterHistory />
        )}
      </div>

      {/* Add Visitor Modal */}
      {addModalOpen && (
<ManagerVisitorsRegisterAddModal {...{ setAddModalOpen, handleAddVisitor }} />
      )}

    </div>
  );
}