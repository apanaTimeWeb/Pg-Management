// @ts-nocheck
'use client';
import React from 'react';
import type { ManagerInventoryItem } from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_types/ManagerInventoryItemsTypes';

interface Props { activeTab: string; setActiveTab: (value: string) => void; }
export default function ManagerInventoryItemsNavigation({ activeTab, setActiveTab }: Props) {
  return (
        <div className="flex items-center gap-1 p-2 border-b border-border/50 bg-page/30 shrink-0 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('stock')}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${activeTab === 'stock' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            Current Stock
          </button>
          <button 
            onClick={() => setActiveTab('transactions')}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${activeTab === 'transactions' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            Stock In / Out
          </button>
          <button 
            onClick={() => setActiveTab('damaged')}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${activeTab === 'damaged' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            Damage & Lost
          </button>
          <button 
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${activeTab === 'requests' ? 'bg-card text-indigo-600 shadow-sm border border-border/50' : 'text-secondary hover:bg-page hover:text-primary'}`}
          >
            Purchase Requests
          </button>
        </div>
  );
}
