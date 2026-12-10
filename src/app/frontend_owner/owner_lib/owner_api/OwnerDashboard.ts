// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';

import type { Property } from '@/app/frontend_owner/owner_lib/owner_api/OwnerProperties';
import { propertiesApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerProperties';
import { calculateOwnerDashboardOverviewRevenue, calculateOwnerDashboardOverviewExpenses } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/owner_dashboard_overview_utilities/OwnerDashboardOverviewFinancialMetrics';
import { buildOwnerDashboardOverviewProjections } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/owner_dashboard_overview_utilities/OwnerDashboardOverviewProjections';

export interface OwnerDashboardMetrics {
  totalPGs: number;
  totalRooms: number;
  totalBeds: number;
  occupiedBeds: number;
  vacantBeds: number;
  occupancyPercent: number;
  thisMonthCollection: number;
  yearlyRevenue: number;
  pendingRent: number;
  totalExpenses: number;
  netProfit: number;
  expenseBreakdown: { category: string; amount: number }[];
  openComplaints: number;
  staffPresent: number;
  messRevenue: number;
  
  occupancyByProperty: { name: string; occupied: number; total: number }[];
  collectionVsPending: { month: string; collected: number; pending: number }[];
  defaulters: { name: string; room: string; amount: number; property: string }[];
  vacantBedsList: { property: string; room: string; bed: string }[];
  latestEnquiries: { name: string; date: string; status: string; property: string }[];
}

export const dashboardApi = {
  getOwnerMetrics: (ownerId: string, selectedPropertyId: string | 'all'): OwnerDashboardMetrics => {
    const allProps = propertiesApi.listByOwner(ownerId);
    
    // Filter properties context
    const contextProps = selectedPropertyId === 'all' 
      ? allProps 
      : allProps.filter(p => p.id === selectedPropertyId);
      
    const propIds = contextProps.map(p => p.id);

    // If no properties, return zeroes
    if (propIds.length === 0) {
      return {
        totalPGs: 0, totalRooms: 0, totalBeds: 0, occupiedBeds: 0, vacantBeds: 0, occupancyPercent: 0,
        thisMonthCollection: 0, yearlyRevenue: 0, pendingRent: 0, totalExpenses: 0, netProfit: 0, openComplaints: 0, staffPresent: 0, messRevenue: 0,
        expenseBreakdown: [],
        occupancyByProperty: [], collectionVsPending: [], defaulters: [], vacantBedsList: [], latestEnquiries: []
      };
    }

    // Fetch related collections
    const beds = db.getAll<any>(STORAGE_KEYS.BEDS).filter(b => !b.isDeleted);
    const rooms = db.getAll<any>(STORAGE_KEYS.ROOMS).filter(r => !r.isDeleted && propIds.includes(r.propertyId));
    const roomIds = rooms.map(r => r.id);
    const contextBeds = beds.filter(b => roomIds.includes(b.roomId));
    
    const invoices = db.getAll<any>(STORAGE_KEYS.INVOICES).filter(i => propIds.includes(i.propertyId) && !i.isDeleted);
    const payments = db.getAll<any>(STORAGE_KEYS.PAYMENTS).filter(p => !p.isDeleted);
    
    const { thisMonthCollection, pendingRent, currentMonth } = calculateOwnerDashboardOverviewRevenue(invoices);

    // Expenses calculations
    const expenses = db.getAll<any>(STORAGE_KEYS.EXPENSES).filter(e => propIds.includes(e.propertyId) && !e.isDeleted);
    const { totalExpenses, expenseBreakdown } = calculateOwnerDashboardOverviewExpenses(expenses, currentMonth);

    const netProfit = thisMonthCollection - totalExpenses;

    // Yearly projection
    const yearlyRevenue = thisMonthCollection * 12;

    const complaints = db.getAll<any>(STORAGE_KEYS.COMPLAINTS).filter(c => propIds.includes(c.propertyId) && !c.isDeleted);
    const openComplaints = complaints.filter(c => c.status !== 'resolved').length;
    const staff = db.getAll<any>(STORAGE_KEYS.STAFF).filter(s => !s.isDeleted && s.assignedPropertyIds?.some((id: string) => propIds.includes(id)));
    const enquiries = db.getAll<any>(STORAGE_KEYS.ENQUIRIES).filter(e => !e.isDeleted && propIds.includes(e.propertyId));
    const wallets = db.getAll<any>(STORAGE_KEYS.WALLETS).filter(w => !w.isDeleted); // Mess revenue proxy
    const students = db.getAll<any>(STORAGE_KEYS.USERS).filter(u => !u.isDeleted && u.role === 'student' && propIds.includes(u.propertyId));

    const totalRooms = roomIds.length;
    const totalBeds = contextBeds.length;
    const occupiedBeds = contextBeds.filter(b => b.status === 'Occupied' || b.status === 'occupied').length;
    const vacantBeds = totalBeds - occupiedBeds;
    const occupancyPercent = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;

    const staffPresent = staff.length; // Dummy
    const messRevenue = wallets.reduce((sum, w) => sum + (w.balance || 0), 0); // Dummy

    const { occupancyByProperty, collectionVsPending, defaulters, vacantBedsList, latestEnquiries } = buildOwnerDashboardOverviewProjections(contextProps, rooms, beds, contextBeds, invoices, students, enquiries, thisMonthCollection, pendingRent);

    return {
      totalPGs: contextProps.length,
      totalRooms,
      totalBeds,
      occupiedBeds,
      vacantBeds,
      occupancyPercent,
      thisMonthCollection,
      yearlyRevenue,
      pendingRent,
      totalExpenses,
      netProfit,
      openComplaints,
      staffPresent,
      messRevenue,
      expenseBreakdown,
      occupancyByProperty,
      collectionVsPending,
      defaulters,
      vacantBedsList,
      latestEnquiries
    };
  }
};
