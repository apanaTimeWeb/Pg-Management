// @ts-nocheck
'use client';
import React from 'react';
import { Package, ShoppingCart } from 'lucide-react';
import type { ManagerInventoryItem } from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_types/ManagerInventoryItemsTypes';

interface Props { handleOpenRequest: (item?: ManagerInventoryItem) => void; }
export default function ManagerInventoryItemsHeader({ handleOpenRequest }: Props) {
  return (
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-xl text-indigo-600">
              <Package className="w-6 h-6"/>
            </div>
            Inventory Management
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1 font-medium">Monitor operational stock and manage purchase requests.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => handleOpenRequest()}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all"
          >
            <ShoppingCart className="w-4 h-4" /> Request New Stock
          </button>
        </div>
      </div>
  );
}
