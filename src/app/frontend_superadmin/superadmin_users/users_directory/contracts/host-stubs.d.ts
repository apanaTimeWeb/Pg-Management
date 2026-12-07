// Actual route input for workspace and standalone preview; not a user service or authorization contract.
import type { SuperadminUsersDirectoryRecord } from '@/app/frontend_superadmin/superadmin_users/users_directory/types/superadmin_users_directory.types';
export interface SuperadminUsersDirectoryHostInput {
  tab?: string;
  /** Optional supplied display fixture, not authenticated user records. */
  records?: readonly SuperadminUsersDirectoryRecord[];
}
