'use client';

import { useState } from 'react';

/** Initialize from the route-selected tab; local tab clicks do not change the URL. */
export function useOwnerProfileDetails(initialTab: string) {
  const [activeTab, setActiveTab] = useState(initialTab);
  return { activeTab, setActiveTab };
}
