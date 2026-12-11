// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { 
  Package, Search, Filter, Plus, ArrowDownToLine, ArrowUpFromLine, 
  AlertTriangle, ShieldAlert, ShoppingCart, ListTodo, Wrench, 
  Utensils, Bed, Sparkles, Box, CheckCircle2, X
} from 'lucide-react';

import { useManagerPropertyContext } from '@/app/frontend_manager/manager_components/ManagerPropertyContext';
import { useManagerInventoryItems } from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_hooks/useManagerInventoryItems';
import type { ManagerInventoryItem } from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_types/ManagerInventoryItemsTypes';
import ManagerInventoryItemsHeader from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_components/ManagerInventoryItemsHeader';
import ManagerInventoryItemsNavigation from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_components/ManagerInventoryItemsNavigation';
import ManagerInventoryItemsFilters from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_components/ManagerInventoryItemsFilters';
import ManagerInventoryItemsStockTable from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_components/ManagerInventoryItemsStockTable';
import ManagerInventoryItemsPlaceholder from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_components/ManagerInventoryItemsPlaceholder';
import ManagerInventoryItemsStockOutModal from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_components/ManagerInventoryItemsStockOutModal';
import ManagerInventoryItemsPurchaseRequestModal from '@/app/frontend_manager/manager_inventory/inventory_items/manager_inventory_items_components/ManagerInventoryItemsPurchaseRequestModal';

export default function ManagerInventoryItemsMain() {
  const { selectedPropertyId, loading: ctxLoading } = useManagerPropertyContext();
  const userId = 'manager-1'; // Mock user id
  
  const {
    inventory, activeTab, setActiveTab, 
    handleUpdateQty
  } = useManagerInventoryItems(selectedPropertyId, ctxLoading, userId);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [stockOutModalOpen, setStockOutModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ManagerInventoryItem | null>(null);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Room Items': return <Bed className="w-4 h-4" />;
      case 'Cleaning': return <Sparkles className="w-4 h-4" />;
      case 'Kitchen': return <Utensils className="w-4 h-4" />;
      case 'Food': return <Package className="w-4 h-4" />;
      case 'Maintenance': return <Wrench className="w-4 h-4" />;
      case 'Stationery': return <ListTodo className="w-4 h-4" />;
      default: return <Box className="w-4 h-4" />;
    }
  };

  const filteredInventory = inventory.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const handleOpenRequest = (item?: ManagerInventoryItem) => {
    if(item) setSelectedItem(item);
    else setSelectedItem(null);
    setRequestModalOpen(true);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 animate-in fade-in duration-500 w-full h-[calc(100vh-4rem)] flex flex-col">
      
      {/* Header */}
<ManagerInventoryItemsHeader handleOpenRequest={handleOpenRequest} />

      <div className="bg-card border border-border/60 rounded-2xl shadow-sm flex flex-col flex-1 min-h-0 overflow-hidden">
        
        {/* Top Navigation */}
<ManagerInventoryItemsNavigation {...{ activeTab, setActiveTab }} />

        {/* Filters Area (Only for Current Stock) */}
        {activeTab === 'stock' && (
<ManagerInventoryItemsFilters {...{ selectedCategory, setSelectedCategory, searchTerm, setSearchTerm }} />
        )}

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50/30">
          {activeTab === 'stock' && (
<ManagerInventoryItemsStockTable {...{ filteredInventory, getCategoryIcon, setSelectedItem, setStockOutModalOpen, handleOpenRequest }} />
          )}

          {activeTab !== 'stock' && (
<ManagerInventoryItemsPlaceholder activeTab={activeTab} />
          )}
        </div>
      </div>

      {/* Stock Out Modal */}
      {stockOutModalOpen && selectedItem && (
<ManagerInventoryItemsStockOutModal {...{ selectedItem, setStockOutModalOpen }} />
      )}

      {/* Request Purchase Modal */}
      {requestModalOpen && (
<ManagerInventoryItemsPurchaseRequestModal {...{ selectedItem, setRequestModalOpen }} />
      )}

    </div>
  );
}