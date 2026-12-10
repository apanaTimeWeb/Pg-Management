import { OWNER_COMPLAINTS_TICKETS_ROUTES } from '@/app/frontend_owner/owner_complaints/complaints_tickets/owner_complaints_tickets_url_config';

export type OwnerComplaintsTicketsRouteView = 'complaints' | 'assignments' | 'history' | 'oversight' | 'log';
export type OwnerComplaintsTicketsRouteQuery = Record<string, string | string[] | undefined>;

/** Canonical leaf defaults to the original sample complaints view. */
export function resolveOwnerComplaintsTicketsView(view: string | string[] | undefined): OwnerComplaintsTicketsRouteView {
  return view === 'assignments' || view === 'history' || view === 'oversight' || view === 'log' ? view : 'complaints';
}

/** Old entry points always select their original view and retain unrelated query parameters. */
export function ownerComplaintsTicketsRedirect(view: OwnerComplaintsTicketsRouteView, values: OwnerComplaintsTicketsRouteQuery): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (key === 'view' || value === undefined) continue;
    if (Array.isArray(value)) value.forEach(item => params.append(key, item));
    else params.set(key, value);
  }
  params.set('view', view);
  return `${OWNER_COMPLAINTS_TICKETS_ROUTES.page}?${params.toString()}`;
}
