const page = '/frontend_owner/owner_complaints/complaints_tickets';

export const OWNER_COMPLAINTS_TICKETS_ROUTES = {
  page,
  complaints: page + '?view=complaints',
  assignments: page + '?view=assignments',
  history: page + '?view=history',
  oversight: page + '?view=oversight',
  log: page + '?view=log',
} as const;

/** No verified HTTP complaint contract in this structural checkpoint. */
export const OWNER_COMPLAINTS_TICKETS_API = {} as const;
