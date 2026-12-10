export interface OwnerNoticesAnnouncementsForm {
  title: string;
  category: string;
  priority: string;
  content: string;
  targetPG: string;
}

/** Existing browser-store fields, not a verified API DTO. Older seeded rows may omit category/targetPG. */
export interface OwnerNoticesAnnouncementsRecord {
  id: string;
  propertyId: string;
  title: string;
  content: string;
  category?: string;
  priority?: string;
  targetPG?: string;
  targetRole?: string;
  createdAt: string;
  updatedAt?: string;
  isDeleted?: boolean;
}
export interface OwnerNoticesAnnouncementsBroadcast {
  id: string;
  message: string;
  channels?: string[];
  sentAt: string;
  deliveredCount: number;
  status: string;
}
export type OwnerNoticesAnnouncementsChannels = Record<string, boolean>;
export interface OwnerNoticesAnnouncementsProperty { id: string; name: string }
