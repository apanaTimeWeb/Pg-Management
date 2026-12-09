'use client';

import { useSyncExternalStore } from 'react';
import { ownerStaffDirectoryHost } from '@/app/frontend_owner/owner_staff/staff_directory/api/owner_staff_directory.host';

/** Recheck the demo-store owner on renders, cross-tab storage changes and focus.
 * This cannot enforce a server session or observe every same-tab mutation. */
function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener('focus', onChange);
  document.addEventListener('visibilitychange', onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener('focus', onChange);
    document.removeEventListener('visibilitychange', onChange);
  };
}
function snapshot(): string | null {
  try { return ownerStaffDirectoryHost.activeOwnerId(); } catch { return null; }
}
export function useOwnerStaffDirectoryActiveOwner(): string | null {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}
