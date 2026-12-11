'use client';

import React, { useState } from 'react';
import { 
  MessageSquareWarning, Search, Filter, AlertCircle, CheckCircle2, 
  Clock, Image as ImageIcon, Send, User, MapPin, Briefcase, 
  ChevronRight, Wrench, XCircle, RotateCcw, Zap, Droplets, 
  Wifi, ShieldAlert, Coffee, Armchair
} from 'lucide-react';
import type { Complaint, ComplaintStatus, ComplaintCategory, Priority } from '@/app/frontend_manager/manager_complaints/complaints_cases/manager_complaints_cases_types/ManagerComplaintsCasesViewTypes';
import { INITIAL_COMPLAINTS } from '@/app/frontend_manager/manager_complaints/complaints_cases/manager_complaints_cases_mocks/manager_complaints_cases_fixtures/manager_complaints_cases.fixtures';
import ManagerComplaintsCasesList from '@/app/frontend_manager/manager_complaints/complaints_cases/manager_complaints_cases_components/ManagerComplaintsCasesList';
import ManagerComplaintsCasesDetails from '@/app/frontend_manager/manager_complaints/complaints_cases/manager_complaints_cases_components/ManagerComplaintsCasesDetails';
import { useManagerPropertyContext } from '@/app/frontend_manager/manager_components/ManagerPropertyContext';
import { api } from '@/app/frontend_manager/manager_lib/manager_api/ManagerApi';

export default function ManagerComplaintsCasesMain() {
  const { selectedPropertyId, loading: ctxLoading } = useManagerPropertyContext();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | ComplaintStatus>('All');
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    if (ctxLoading) return;
    if (!selectedPropertyId) {
      setComplaints([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    // In real app: fetch from API, map if needed
    // For now we just merge mock API with the required UI structure
    const fetched = api.managerOperations.listComplaints(selectedPropertyId) as unknown as any[];
    
    // Fallback if db is empty or to match UI
    if (fetched.length === 0) {
      // simulate delay
      setTimeout(() => {
        setComplaints(INITIAL_COMPLAINTS);
        setSelectedComplaint(INITIAL_COMPLAINTS[0] ?? null);
        setLoading(false);
      }, 500);
    } else {
      setComplaints(fetched);
      setSelectedComplaint(fetched[0] ?? null);
      setLoading(false);
    }
  }, [selectedPropertyId, ctxLoading]);

  const filteredComplaints = complaints.filter(c => {
    const titleMatch = c.title ? c.title.toLowerCase().includes(searchTerm.toLowerCase()) : false;
    const studentMatch = c.student ? c.student.toLowerCase().includes(searchTerm.toLowerCase()) : false;
    const roomMatch = c.room ? c.room.includes(searchTerm) : false;
    
    const matchesSearch = titleMatch || studentMatch || roomMatch;
    const matchesStatus = filterStatus === 'All' || c.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  if (loading || ctxLoading) {
    return <div className="p-8 flex items-center justify-center min-h-[50vh]"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  const getStatusColor = (status: ComplaintStatus) => {
    switch (status) {
      case 'New': return 'bg-red-100 text-red-700 border-red-200';
      case 'Reviewed': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Assigned': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'In Progress': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Resolved': return 'bg-green-100 text-green-700 border-green-200';
      case 'Closed': return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getCategoryIcon = (category: ComplaintCategory) => {
    switch(category) {
      case 'Electrical': return <Zap className="w-4 h-4 text-yellow-500" />;
      case 'Plumbing': return <Droplets className="w-4 h-4 text-blue-500" />;
      case 'Internet': return <Wifi className="w-4 h-4 text-indigo-500" />;
      case 'Cleaning': return <CheckCircle2 className="w-4 h-4 text-teal-500" />;
      case 'Safety': return <ShieldAlert className="w-4 h-4 text-red-500" />;
      case 'Food': return <Coffee className="w-4 h-4 text-orange-500" />;
      case 'Furniture': return <Armchair className="w-4 h-4 text-amber-600" />;
      default: return <Wrench className="w-4 h-4 text-gray-500" />;
    }
  };

  const handleStatusUpdate = (newStatus: ComplaintStatus) => {
    if (selectedComplaint) {
      api.managerOperations.updateComplaintStatus(selectedComplaint.id, newStatus, 'manager-1');
      setComplaints(prev => prev.map(c => c.id === selectedComplaint.id ? { ...c, status: newStatus } : c));
      setSelectedComplaint(prev => prev ? ({ ...prev, status: newStatus }) : null);
    }
  };

  const handlePriorityUpdate = (newPriority: Priority) => {
    if (selectedComplaint) {
      setComplaints(prev => prev.map(c => c.id === selectedComplaint.id ? { ...c, priority: newPriority } : c));
      setSelectedComplaint(prev => prev ? ({ ...prev, priority: newPriority }) : null);
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim() || !selectedComplaint) return;
    const comment = { user: 'Manager', text: newComment, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), isManager: true };
    setComplaints(prev => prev.map(c => c.id === selectedComplaint.id ? { ...c, comments: [...(c.comments || []), comment] } : c));
    setSelectedComplaint(prev => prev ? ({ ...prev, comments: [...(prev.comments || []), comment] }) : null);
    setNewComment('');
  };

  const handleAssign = () => {
    if (!selectedComplaint) return;
    const person = window.prompt("Assign task to (Staff/Vendor name):");
    if (person) {
      api.managerOperations.updateComplaintStatus(selectedComplaint.id, 'Assigned', 'manager-1');
      setComplaints(prev => prev.map(c => c.id === selectedComplaint.id ? { ...c, assignedTo: person, status: 'Assigned' } : c));
      setSelectedComplaint(prev => prev ? ({ ...prev, assignedTo: person, status: 'Assigned' }) : null);
    }
  };

  const handleResolve = () => {
    if (!selectedComplaint) return;
    const resolution = window.prompt("Enter resolution details:");
    if (resolution) {
      api.managerOperations.resolveComplaintWithCost(selectedComplaint.id, 0, resolution, 'manager-1');
      setComplaints(prev => prev.map(c => c.id === selectedComplaint.id ? { ...c, resolution, status: 'Resolved' } : c));
      setSelectedComplaint(prev => prev ? ({ ...prev, resolution, status: 'Resolved' }) : null);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <MessageSquareWarning className="w-6 h-6"/>
            </div>
            Complaints Management
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Manage and resolve student complaints effectively.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        
<ManagerComplaintsCasesList {...{ filteredComplaints, selectedComplaint, filterStatus, setFilterStatus, searchTerm, setSearchTerm, setSelectedComplaint, getStatusColor, getCategoryIcon }} />
<ManagerComplaintsCasesDetails {...{ selectedComplaint, getStatusColor, getCategoryIcon, handlePriorityUpdate, handleStatusUpdate, handleAssign, handleResolve, newComment, setNewComment, handleAddComment }} />
    </div>
  </div>
  );
}