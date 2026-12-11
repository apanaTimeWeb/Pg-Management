// @ts-nocheck
'use client';
import React from 'react';
import { Box } from 'lucide-react';
import type { ManagerInventoryItem } from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_types/ManagerInventoryItemsTypes';

interface Props { activeTab: string; }
export default function ManagerInventoryItemsPlaceholder({ activeTab }: Props) {
  return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-card">
              <div className="w-16 h-16 bg-page rounded-full flex items-center justify-center border border-border shadow-sm mb-4">
                <Box className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-lg font-bold text-primary">Data View Placeholder</h3>
              <p className="text-sm text-secondary mt-1 max-w-sm">
                Tabular data for {activeTab === 'transactions' ? 'Stock In/Out history' : activeTab === 'damaged' ? 'Damaged and Lost items' : 'Purchase Requests status'} will be listed here.
              </p>
            </div>
  );
}
