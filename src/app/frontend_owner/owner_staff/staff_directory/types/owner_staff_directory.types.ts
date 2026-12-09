/** Local presentation and demo command contracts, not an HTTP or authorization contract. */
export type StaffRoleType = 'manager' | 'cook' | 'guard' | 'cleaner';
export type StaffShift = 'Morning' | 'Evening' | 'Night' | 'Flexible';
export interface StaffPermissions {
  canEditRent: boolean;
  canAddExpense: boolean;
  canOnboardStudent: boolean;
  canBroadcast: boolean;
  canCollectCash: boolean;
}
export interface CreateStaffDto {
  name: string;
  email: string;
  phone: string;
  password?: string;
  roleType: StaffRoleType;
  assignedPropertyIds: string[];
  salary: number;
  joinDate: string;
  shift: StaffShift;
  permissions?: StaffPermissions;
}
export interface TeamMember {
  user: { id: string; name: string; email: string; phone?: string; assignedPropertyIds?: string[] };
  profile: { staffType: StaffRoleType; salary: number; joinDate: string; shift: StaffShift; permissions: StaffPermissions };
}
export interface OwnerStaffDirectoryTeamPort {
  activeOwnerId(): string | null;
  listByOwner(ownerId: string): TeamMember[];
  getTeamMemberById(userId: string): TeamMember | null;
  createTeamMember(data: CreateStaffDto, actorId: string): { user: { email: string } };
}
export type OwnerStaffDirectorySampleView = 'all' | 'managers' | 'cooks';
export interface OwnerStaffDirectorySampleRow {
  id: string;
  name: string;
  role: string;
  phone: string;
  property: string;
  salary: number;
  status: string;
}
export type OwnerStaffDirectoryPreviewScenario = 'ACTIVE_RECORDS' | 'EMPTY_DATA' | 'UNAUTHORIZED' | 'LOCAL_ERROR' | 'LOADING';
