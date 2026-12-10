'use client';

import { useSearchParams } from 'next/navigation';
import { resolveOwnerComplaintsTicketsView } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_utilities/OwnerComplaintsTicketsRouteUtilities';
import type { OwnerNavigationItemProps } from '../owner_navigation_types/OwnerNavigationTypes';
import { OwnerNavigationItem } from './OwnerNavigationItem';

/** Only the Complaint group reads query state; preserve duplicate/invalid view fallback. */
export function OwnerNavigationComplaintItem(props: OwnerNavigationItemProps) {
  const searchParams = useSearchParams();
  const values = searchParams.getAll('view');
  const view = resolveOwnerComplaintsTicketsView(values.length === 1 ? values[0] : values);
  return <OwnerNavigationItem {...props} complaintView={view} />;
}
