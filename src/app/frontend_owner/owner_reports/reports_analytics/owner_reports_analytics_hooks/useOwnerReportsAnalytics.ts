'use client';

import { useState } from 'react';
import type { OwnerReportsAnalyticsTab } from '../owner_reports_analytics_types/OwnerReportsAnalyticsTypes';

/** Local tab and export-menu state only. The export choices have no source handlers. */
export function useOwnerReportsAnalytics() {
  const [activeTab, setActiveTab] = useState<OwnerReportsAnalyticsTab>('occupancy');
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const toggleExportMenu = () => setIsExportMenuOpen(!isExportMenuOpen);
  return { activeTab, setActiveTab, isExportMenuOpen, toggleExportMenu };
}
