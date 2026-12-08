/** Provisional UI/read models, not backend DTOs. Source IDs 095,096,105–107,110,135,139–146,205–206. */
export interface AdminAccommodationPropertiesScope {
  readonly tenantId: string;
  readonly branchId: string | null;
  readonly userId: string;
  /** Distinct owner-profile identity; never infer from userId. */
  readonly ownerId: string;
}
export type AdminAccommodationPropertiesRequest = {
  readonly scope: AdminAccommodationPropertiesScope;
} & ({ readonly kind: 'list' } | { readonly kind: 'detail'; readonly propertyId: string });
export type AdminAccommodationPropertyType = 'boys' | 'girls' | 'coed';
export type AdminAccommodationPropertyStatus = 'active' | 'maintenance' | 'suspended' | 'archived';
export interface AdminAccommodationPropertiesInformation {
  code: string | null; state: string | null; officialEmail: string | null;
  website: string | null; mapsUrl: string | null; supportContact: string | null;
  facebook: string | null; instagram: string | null; logoUrl: string | null;
  gateOpen: string | null; gateClose: string | null; checkIn: string | null; checkOut: string | null;
  houseRules: string[] | null;
  agreement: { id: string; name: string; mediaType: string | null; sizeBytes: number | null } | null;
}
export interface AdminAccommodationPropertiesPricingDraft {
  name: string; startMonth: number; endMonth: number;
  adjustmentType: 'percentage' | 'fixed'; adjustmentValue: number;
}
export interface AdminAccommodationPropertiesPricingRule extends AdminAccommodationPropertiesPricingDraft {
  id: string; propertyId: string;
}
export interface AdminAccommodationPropertiesRecord {
  id: string; ownerId: string; name: string; slug: string; type: AdminAccommodationPropertyType;
  address: string; city: string; pincode: string; landmark: string; description: string;
  contactName: string | null; contactPhone: string | null;
  floorsCount: number; amenities: string[]; nightEntryTime: string; noticePeriodDays: number;
  messEnabled: boolean; visitorCutoff: string; defaultDeposit: number; rentCycleDate: number;
  photos: string[]; bedsPlanned: number; createdAt: string; updatedAt: string;
  status: AdminAccommodationPropertyStatus | null;
  information: AdminAccommodationPropertiesInformation;
  metrics: { rooms: number | null; buildings: number | null; totalBeds: number | null;
    occupiedBeds: number | null; vacantBeds: number | null; occupancyPercent: number | null;
    monthlyCollection: number | null; collectionMonth: string | null; hygieneRating: number | null; assignedManagerName: string | null };
  /** Masked summary only; no staff-owned profiles. */
  managers: { id: string; name: string | null; phone: string | null; email: string | null }[] | null;
  pricingRules: AdminAccommodationPropertiesPricingRule[] | null;
}
export interface AdminAccommodationPropertiesQuota {
  planId: string | null; planName: string | null; subscriptionStatus: 'active' | 'inactive' | 'expired' | null;
  usedProperties: number | null; maxProperties: number | null;
  usedBeds: number | null; maxBeds: number | null; asOf: string | null;
  /** A read model is not permission to provision. */
  canCreate: boolean | null;
}
/** UI draft only: no ownerId, generated IDs, upload tokens, or server-managed state. */
export interface AdminAccommodationPropertiesCreateDraft {
  name: string; slug: string; type: AdminAccommodationPropertyType; description: string;
  address: string; city: string; pincode: string; landmark: string; contactName: string; contactPhone: string;
  floorsCount: number; nightEntryTime: string; noticePeriodDays: number; messEnabled: boolean;
  visitorCutoff: string; defaultDeposit: number; rentCycleDate: number; amenities: string[];
  photos: string[]; bedsPlanned: number | null; generateRooms: boolean;
  singleRoomsCount: number; doubleRoomsCount: number; tripleRoomsCount: number;
  code: string | null; state: string | null; officialEmail: string | null; supportContact: string | null;
  website: string | null; mapsUrl: string | null; buildingsCount: number | null;
}
/** Public information editing remains a local draft; upload/replace agreement is separate and blocked. */
export type AdminAccommodationPropertiesInformationDraft = Pick<AdminAccommodationPropertiesRecord,
  'name' | 'description' | 'address' | 'city' | 'pincode' | 'landmark' | 'contactName' | 'contactPhone'> &
  Omit<AdminAccommodationPropertiesInformation, 'agreement' | 'logoUrl'>;
export type AdminAccommodationPropertiesMutation =
  | { kind: 'create'; draft: AdminAccommodationPropertiesCreateDraft }
  | { kind: 'editInformation'; propertyId: string; draft: AdminAccommodationPropertiesInformationDraft }
  | { kind: 'suspend' | 'archive' | 'delete'; propertyId: string }
  | { kind: 'createPricingRule'; propertyId: string; draft: AdminAccommodationPropertiesPricingDraft }
  | { kind: 'deletePricingRule'; propertyId: string; ruleId: string }
  | { kind: 'uploadLogo' | 'uploadPhotos' | 'replaceAgreement'; propertyId: string };
export interface AdminAccommodationPropertiesSnapshot {
  request: AdminAccommodationPropertiesRequest;
  records: AdminAccommodationPropertiesRecord[];
  quota: AdminAccommodationPropertiesQuota | null;
}
/** Test envelope only. No claim about production HTTP shape or pagination. */
export type AdminAccommodationPropertiesEnvelope =
  | { success: true; requestId: string; message: string; data: AdminAccommodationPropertiesRecord[];
      meta: { total: number; request: AdminAccommodationPropertiesRequest; quota: AdminAccommodationPropertiesQuota | null } }
  | { success: false; requestId: string; message: string; data: null; errorCode: string; statusCode: number };
