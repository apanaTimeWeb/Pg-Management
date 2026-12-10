// @ts-nocheck
// DATA FLOW: Shared property state hook → context provider → existing consumers.
'use client';

// RESPONSIBILITY: Owns the public property context, consumer hook and provider composition.

import React, { createContext, useContext } from 'react';

import { useOwnerPropertyContextState } from '@/app/frontend_owner/owner_property_context/owner_property_context_hooks/useOwnerPropertyContextState';
import type { OwnerPropertyContextType } from '@/app/frontend_owner/owner_property_context/owner_property_context_types/OwnerPropertyContextTypes';

const OwnerPropertyContext = createContext<OwnerPropertyContextType>({
  selectedPropertyId: 'all',
  setSelectedPropertyId: () => {},
  properties: [],
  loading: true,
  refreshProperties: () => {},
});

export const useOwnerPropertyContext = () => useContext(OwnerPropertyContext);

export function OwnerPropertyProvider({ children }: { children: React.ReactNode }) {
  const { selectedPropertyId, setSelectedPropertyId, properties, loading, refreshProperties } = useOwnerPropertyContextState();

  return (
    <OwnerPropertyContext.Provider value={{ selectedPropertyId, setSelectedPropertyId, properties, loading, refreshProperties }}>
      {children}
    </OwnerPropertyContext.Provider>
  );
}

