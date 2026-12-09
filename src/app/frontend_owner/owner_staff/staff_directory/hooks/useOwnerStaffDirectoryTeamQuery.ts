'use client';

import { useEffect, useState } from 'react';

const SEARCH_DEBOUNCE_MS = 300;

/** Private, owner-keyed by the caller. Never reads/writes URL, storage or network. */
export function useOwnerStaffDirectoryTeamQuery() {
  const [page, setPage] = useState(1);
  const [search, updateSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(search), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timeout);
  }, [search]);

  const setSearch = (value: string) => {
    updateSearch(value);
    setPage(1);
  };

  return { page, setPage, search, setSearch, debouncedSearch };
}
