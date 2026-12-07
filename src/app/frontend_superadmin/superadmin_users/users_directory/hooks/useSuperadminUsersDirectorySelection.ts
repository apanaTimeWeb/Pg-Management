'use client';
import {useEffect,useState} from 'react';
import type {SuperadminUsersDirectoryRecord,SuperadminUsersDirectoryView} from '@/app/frontend_superadmin/superadmin_users/users_directory/types/superadmin_users_directory.types';
import {SuperadminUsersDirectoryFixture} from '@/app/frontend_superadmin/superadmin_users/users_directory/mocks/SuperadminUsersDirectoryFixture';
import {filterSuperadminUsersDirectory} from '@/app/frontend_superadmin/superadmin_users/users_directory/utils/SuperadminUsersDirectoryFilter';
const views:readonly SuperadminUsersDirectoryView[]=['all','students','managers','cooks','pending','suspended'];
export function useSuperadminUsersDirectorySelection(raw?: string, source: readonly SuperadminUsersDirectoryRecord[] = SuperadminUsersDirectoryFixture) {
  const view = views.find(item => item === raw) ?? 'all';
  const [selection, setSelection] = useState<{id:string; view:SuperadminUsersDirectoryView} | null>(null);
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(search), 300);
    return () => clearTimeout(timeout);
  }, [search]);
  // Resolve against current supplied records and view, never a stale copied user object.
  const selected = selection?.view === view
    ? filterSuperadminUsersDirectory(source, view, '').find(record => record.id === selection.id) ?? null
    : null;
  const selectionUnavailable = selection !== null && selected === null;
  useEffect(() => { if (selectionUnavailable) setSelection(null); }, [selectionUnavailable]);
  function select(record: SuperadminUsersDirectoryRecord | null) {
    setSelection(record ? { id:record.id, view } : null);
  }
  return {view, selected, select, search, setSearch, records:filterSuperadminUsersDirectory(source, view, debounced)};
}
