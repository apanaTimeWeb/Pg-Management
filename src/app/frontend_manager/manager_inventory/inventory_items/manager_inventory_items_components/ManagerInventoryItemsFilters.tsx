'use client';
import React from 'react';
import { Search } from 'lucide-react';
import type { ManagerInventoryItem } from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_types/ManagerInventoryItemsTypes';

interface Props { selectedCategory: string; setSelectedCategory: (value: string) => void; searchTerm: string; setSearchTerm: (value: string) => void; }
export default function ManagerInventoryItemsFilters({ selectedCategory, setSelectedCategory, searchTerm, setSearchTerm }: Props) {
  return (
          <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card shrink-0">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar flex-1">
              {['All', 'Room Items', 'Cleaning', 'Kitchen', 'Food', 'Maintenance', 'Stationery'].map((cat) => (
                <button
                  key={cat} aria-pressed={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                    selectedCategory === cat 
                      ? 'bg-indigo-600 text-white border-indigo-600' 
                      : 'bg-page text-secondary border-border/60 hover:bg-gray-100 hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64 shrink-0">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
              <input 
                type="text" 
                aria-label="Search items" placeholder="Search items..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-input border border-border rounded-lg text-sm font-medium focus:outline-none focus:border-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2"
              />
            </div>
          </div>
  );
}
