// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { OwnerReportsBusinessIntelligenceLegacyOccupancy } from '@/app/frontend_owner/owner_reports/reports_business_intelligence/owner_reports_business_intelligence_utilities/OwnerReportsBusinessIntelligenceLegacyOccupancy';
import { OwnerReportsBusinessIntelligenceLegacyCollectionEfficiency } from '@/app/frontend_owner/owner_reports/reports_business_intelligence/owner_reports_business_intelligence_utilities/OwnerReportsBusinessIntelligenceLegacyCollectionEfficiency';
import { OwnerReportsBusinessIntelligenceLegacyOpenComplaints } from '@/app/frontend_owner/owner_reports/reports_business_intelligence/owner_reports_business_intelligence_utilities/OwnerReportsBusinessIntelligenceLegacyOpenComplaints';

export const reportsApi = {
  getOwnerReport: (ownerId: string, propertyId?: string) => {
    let ownerProps = db.getAll<any>(STORAGE_KEYS.PROPERTIES).filter(p => p.ownerId === ownerId);
    if (propertyId && propertyId !== 'all') {
      ownerProps = ownerProps.filter(p => p.id === propertyId);
    }
    const propIds = ownerProps.map(p => p.id);

    const beds = db.getAll<any>(STORAGE_KEYS.BEDS).filter(b => b.propertyId && propIds.includes(b.propertyId));
    const { totalBeds, occupiedBeds, occupancyRate } = OwnerReportsBusinessIntelligenceLegacyOccupancy(beds);

    const invoices = db.getAll<any>(STORAGE_KEYS.INVOICES).filter(i => propIds.includes(i.propertyId));
    const collectionEfficiency = OwnerReportsBusinessIntelligenceLegacyCollectionEfficiency(invoices);

    const complaints = db.getAll<any>(STORAGE_KEYS.COMPLAINTS).filter(c => propIds.includes(c.propertyId));
    const openComplaints = OwnerReportsBusinessIntelligenceLegacyOpenComplaints(complaints);

    return {
      occupancyRate,
      totalBeds,
      occupiedBeds,
      collectionEfficiency,
      openComplaints,
      totalComplaints: complaints.length
    };
  }
};
