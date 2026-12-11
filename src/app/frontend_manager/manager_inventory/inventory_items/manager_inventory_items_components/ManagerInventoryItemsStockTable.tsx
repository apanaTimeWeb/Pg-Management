'use client';
import React from 'react';
import { AlertTriangle, CheckCircle2, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';
import type { ManagerInventoryItem } from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_types/ManagerInventoryItemsTypes';

interface Props { filteredInventory: ManagerInventoryItem[]; getCategoryIcon: (category: string) => React.ReactNode; setSelectedItem: (item: ManagerInventoryItem) => void; setStockOutModalOpen: (value: boolean) => void; handleOpenRequest: (item?: ManagerInventoryItem) => void; }
export default function ManagerInventoryItemsStockTable({ filteredInventory, getCategoryIcon, setSelectedItem, setStockOutModalOpen, handleOpenRequest }: Props) {
  return (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-card border-b border-border/50 sticky top-0">
                  <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Item Name</th>
                  <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Category</th>
                  <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Stock Level</th>
                  <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Status</th>
                  <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm bg-card">
                {filteredInventory.map(item => {
                  const isLow = item.quantity <= (item.threshold || 0);
                  return (
                    <tr key={item.id} className="border-b border-border/30 hover:bg-page/40 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-bold text-primary">{item.name}</div>
                        <div className="text-xs text-secondary mt-0.5">ID: {item.id}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-page border border-border/60 rounded-md text-xs font-bold text-secondary">
                          {getCategoryIcon(item.category)} {item.category}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-end gap-1">
                          <span className={`text-xl font-black ${isLow ? 'text-red-600' : 'text-primary'}`}>
                            {item.quantity}
                          </span>
                          <span className="text-xs font-bold text-secondary mb-1">{item.unit}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        {isLow ? (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-100 text-red-700 border border-red-200 rounded-md text-xs font-bold">
                            <AlertTriangle className="w-3.5 h-3.5" /> Low Stock
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-100 text-green-700 border border-green-200 rounded-md text-xs font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Adequate
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            className="p-1.5 text-secondary hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-transparent hover:border-green-200"
                            title="Stock In" aria-label="Stock In"
                          >
                            <ArrowDownToLine className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => { setSelectedItem(item); setStockOutModalOpen(true); }}
                            className="p-1.5 text-secondary hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors border border-transparent hover:border-orange-200"
                            title="Stock Out / Consume" aria-label="Stock Out / Consume"
                          >
                            <ArrowUpFromLine className="w-4 h-4" />
                          </button>
                          <button 
                            className="p-1.5 text-secondary hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200"
                            title="Report Damaged / Lost" aria-label="Report Damaged / Lost"
                          >
                            <AlertTriangle className="w-4 h-4" />
                          </button>
                          {isLow && (
                            <button 
                              onClick={() => handleOpenRequest(item)}
                              className="px-3 py-1.5 bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 rounded-lg text-xs font-bold ml-2 transition-colors"
                            >
                              Request Purchase
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
  );
}
