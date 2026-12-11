'use client';
import React from 'react';
import { X } from 'lucide-react';
import type { ManagerInventoryItem } from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_types/ManagerInventoryItemsTypes';

interface Props { selectedItem: ManagerInventoryItem; setStockOutModalOpen: (value: boolean) => void; }
export default function ManagerInventoryItemsStockOutModal({ selectedItem, setStockOutModalOpen }: Props) {
  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div role="dialog" aria-label="Stock Out / Consumption" className="bg-card w-full max-w-md max-h-[calc(100dvh-2rem)] rounded-2xl shadow-2xl flex flex-col overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <h3 className="font-black text-primary">Stock Out / Consumption</h3>
              <button type="button" aria-label="Close stock out" onClick={() => setStockOutModalOpen(false)} className="text-secondary hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm font-bold text-secondary">Item</p>
                <p className="font-bold text-primary">{selectedItem.name}</p>
                <p className="text-xs text-secondary mt-1">Available: {selectedItem.quantity} {selectedItem.unit}</p>
              </div>
              <div>
                <label className="text-sm font-bold text-secondary">Quantity to consume</label>
                <input aria-label="Quantity to consume" type="number" min="1" max={selectedItem.quantity} defaultValue="1" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
              </div>
              <div>
                <label className="text-sm font-bold text-secondary">Reason / Assigned to</label>
                <input aria-label="Reason / Assigned to" type="text" placeholder="e.g. For Room 102 cleaning" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
              </div>
            </div>
            <div className="p-4 border-t border-border/50 flex flex-wrap justify-end gap-3">
              <button onClick={() => setStockOutModalOpen(false)} className="px-4 py-2 font-bold text-secondary">Cancel</button>
              <button onClick={() => setStockOutModalOpen(false)} className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700">Confirm Stock Out</button>
            </div>
          </div>
        </div>
  );
}
