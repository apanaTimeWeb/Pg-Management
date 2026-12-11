'use client';
import React from 'react';
import { ShoppingCart, X, ShieldAlert } from 'lucide-react';
import type { ManagerInventoryItem } from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_types/ManagerInventoryItemsTypes';

interface Props { selectedItem: ManagerInventoryItem | null; setRequestModalOpen: (value: boolean) => void; }
export default function ManagerInventoryItemsPurchaseRequestModal({ selectedItem, setRequestModalOpen }: Props) {
  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div role="dialog" aria-label="Purchase Request" className="bg-card w-full max-w-md max-h-[calc(100dvh-2rem)] rounded-2xl shadow-2xl flex flex-col overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/50 flex items-center justify-between bg-page/50">
              <h3 className="font-black text-primary flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-indigo-600" /> Purchase Request
              </h3>
              <button type="button" aria-label="Close purchase request" onClick={() => setRequestModalOpen(false)} className="text-secondary hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-5">
              
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-purple-900 text-sm">Owner Approval Flow</h4>
                  <p className="text-xs text-purple-700 mt-1">As a manager, your purchase request will be sent to the Owner for approval. You cannot directly authorize purchases.</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-secondary">Item Name</label>
                <input aria-label="Item Name" 
                  type="text" 
                  defaultValue={selectedItem?.name || ''} 
                  placeholder="What needs to be purchased?" 
                  className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" 
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-secondary">Quantity Required</label>
                  <input aria-label="Quantity Required" type="number" min="1" defaultValue="1" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="text-sm font-bold text-secondary">Estimated Cost (₹)</label>
                  <input aria-label="Estimated Cost (₹)" type="number" min="0" placeholder="Optional" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500" />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-bold text-secondary">Notes / Reason</label>
                <textarea aria-label="Notes / Reason" rows={2} placeholder="Why is this required?" className="w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:border-indigo-500 resize-none"></textarea>
              </div>

            </div>

            <div className="p-4 border-t border-border/50 flex flex-wrap justify-end gap-3 bg-page">
              <button onClick={() => setRequestModalOpen(false)} className="px-5 py-2.5 font-bold text-secondary hover:text-primary transition-colors">Cancel</button>
              <button onClick={() => setRequestModalOpen(false)} className="px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-md hover:bg-indigo-700 transition-all flex items-center gap-2">
                Send to Owner
              </button>
            </div>
          </div>
        </div>
  );
}
