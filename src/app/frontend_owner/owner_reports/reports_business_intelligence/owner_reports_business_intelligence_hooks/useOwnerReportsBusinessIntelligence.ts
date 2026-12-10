'use client';

import { useState, useEffect } from 'react';
import { useOwnerPropertyContext } from '@/app/frontend_owner/owner_components/OwnerPropertyContext';
import { getSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import type { ReportTab, BIStoredRow, BIStudent, BIInvoice, BIExpense, BIComplaint, BIBed, BIStaff, OwnerReportsBIData } from '../owner_reports_business_intelligence_types/OwnerReportsBusinessIntelligenceTypes';

/** Retains the original session read and property-scoped browser storage effect, including all seven collections and deleted filtering. No new error handling or scope change. */
export function useOwnerReportsBusinessIntelligence() {
  if (typeof window !== 'undefined') getSession();
  const { properties, selectedPropertyId } = useOwnerPropertyContext();

  const [activeTab, setActiveTab] = useState<ReportTab>('overview');
  const [loading, setLoading] = useState(true);

  // Raw data
  const [students, setStudents] = useState<BIStudent[]>([]);
  const [invoices, setInvoices] = useState<BIInvoice[]>([]);
  const [expenses, setExpenses] = useState<BIExpense[]>([]);
  const [complaints, setComplaints] = useState<BIComplaint[]>([]);
  const [rooms, setRooms] = useState<BIStoredRow[]>([]);
  const [beds, setBeds] = useState<BIBed[]>([]);
  const [staff, setStaff] = useState<BIStaff[]>([]);

  useEffect(() => {
    const load = () => {
      setLoading(true);
      const propFilter = <T extends BIStoredRow>(arr: T[]) => selectedPropertyId === 'all' ? arr : arr.filter(x => x.propertyId === selectedPropertyId);
      setStudents(propFilter<BIStudent>(JSON.parse(localStorage.getItem('spg_students') || '[]')).filter(s => !s.isDeleted));
      setInvoices(propFilter<BIInvoice>(JSON.parse(localStorage.getItem('spg_invoices') || '[]')).filter(i => !i.isDeleted));
      setExpenses(propFilter<BIExpense>(JSON.parse(localStorage.getItem('spg_expenses') || '[]')).filter(e => !e.isDeleted));
      setComplaints(propFilter<BIComplaint>(JSON.parse(localStorage.getItem('spg_complaints') || '[]')).filter(c => !c.isDeleted));
      setRooms(propFilter<BIStoredRow>(JSON.parse(localStorage.getItem('spg_rooms') || '[]')).filter(r => !r.isDeleted));
      setBeds(propFilter<BIBed>(JSON.parse(localStorage.getItem('spg_beds') || '[]')).filter(b => !b.isDeleted));
      setStaff(propFilter<BIStaff>(JSON.parse(localStorage.getItem('spg_staff') || '[]')).filter(s => !s.isDeleted));
      setLoading(false);
    };
    load();
  }, [selectedPropertyId]);
  const data: OwnerReportsBIData = { properties, students, invoices, expenses, complaints, rooms, beds, staff };
  return { data, activeTab, setActiveTab, loading };
}
