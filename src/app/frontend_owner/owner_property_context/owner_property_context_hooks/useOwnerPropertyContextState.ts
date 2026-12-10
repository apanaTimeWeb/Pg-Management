// @ts-nocheck
'use client';

import { useState, useEffect } from 'react';

import { propertiesApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerProperties';
import { getSession } from '@/app/frontend_owner/owner_lib/owner_auth/OwnerSession';
import { seedIfNeeded } from '@/app/frontend_owner/owner_lib/owner_mock_seed';

import type { Property } from '@/app/frontend_owner/owner_lib/owner_api/OwnerProperties';

export function useOwnerPropertyContextState() {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    if (typeof window !== 'undefined') setUser(getSession());
  }, []);
  const [selectedPropertyId, setPropertyId] = useState<string | 'all'>('all');
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedIfNeeded(); // Ensure demo data is in localStorage before reading
    const session = getSession();
    if (session?.role === 'owner') {
      const props = propertiesApi.listByOwner(session.id);
      setProperties(props);
      
      const savedState = sessionStorage.getItem('spg_owner_ui_state');
      if (savedState) {
        setPropertyId(savedState);
      }
    }
    setLoading(false);
  }, [user?.id]);

  const refreshProperties = () => {
    if (user?.role === 'owner') {
      const props = propertiesApi.listByOwner(user.id);
      setProperties(props);
    }
  };

  const setSelectedPropertyId = (id: string | 'all') => {
    setPropertyId(id);
    sessionStorage.setItem('spg_owner_ui_state', id);
  };

  return { selectedPropertyId, setSelectedPropertyId, properties, loading, refreshProperties };
}
