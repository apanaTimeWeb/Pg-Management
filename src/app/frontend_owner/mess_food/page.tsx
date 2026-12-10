// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { OwnerFoodMenuSampleModal } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_components/OwnerFoodMenuSampleModal';
import { OwnerFoodMenuSamplePanel } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_components/OwnerFoodMenuSamplePanel';
import { useOwnerFoodMenuSample } from '@/app/frontend_owner/owner_food/food_menu/owner_food_menu_hooks/useOwnerFoodMenuSample';
import { OwnerInventoryItemsKitchenInventoryPanel } from '@/app/frontend_owner/owner_inventory/inventory_items/owner_inventory_items_components/OwnerInventoryItemsKitchenInventoryPanel';
import { Package, UtensilsCrossed, CalendarDays, CheckCircle2, XCircle, Plus, ChevronRight, User, Search, Filter, AlertTriangle, MessageSquare, Flame, Coffee, X, Edit3 } from 'lucide-react';

const MOCK_ATTENDANCE = [
  { id: '101A', room: '101', student: 'Aman Singh', breakfast: 'Eaten', lunch: 'Eaten', dinner: 'Pending', optOut: false },
  { id: '101B', room: '101', student: 'Rahul Sharma', breakfast: 'Opt-Out', lunch: 'Opt-Out', dinner: 'Opt-Out', optOut: true },
  { id: '102A', room: '102', student: 'Vikram Patel', breakfast: 'Eaten', lunch: 'Pending', dinner: 'Pending', optOut: false },
  { id: '103A', room: '103', student: 'Amit Verma', breakfast: 'Missed', lunch: 'Eaten', dinner: 'Pending', optOut: false },
];

export default function MessFoodPage() {
  const [activeTab, setActiveTab] = useState<'menu' | 'attendance' | 'complaints' | 'inventory' | 'wastage'>('menu');
  const { isMenuModalOpen, menuForm, openMenu, closeMenu, changeMealType, publishMenu } = useOwnerFoodMenuSample();

  return (
    <div className="w-full space-y-6">
      
      {/* Create Menu Modal Overlay */}
      {isMenuModalOpen && <OwnerFoodMenuSampleModal menuForm={menuForm} onClose={closeMenu} onPublish={publishMenu} onTypeChange={changeMealType} />}

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <UtensilsCrossed className="w-7 h-7 text-[#F5A623]" />
            Mess & Food Management
          </h1>
          <p className="text-[var(--text-disabled)] text-sm mt-1">Plan menus, track daily meal attendance, and handle food feedback.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={openMenu}
            className="flex items-center gap-2 bg-[#F5A623] hover:bg-[#e09612] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Create Menu
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card p-4 border border-border/50 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-orange-50 text-orange-600 rounded-xl"><Flame className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Meals Planned</p>
            <h3 className="text-2xl font-black text-primary">4</h3>
          </div>
        </div>
        <div className="bg-card p-4 border border-border/50 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-xl"><CheckCircle2 className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Avg Attendance</p>
            <h3 className="text-2xl font-black text-green-600">82%</h3>
          </div>
        </div>
        <div className="bg-card p-4 border border-border/50 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-red-50 text-red-600 rounded-xl"><XCircle className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Meal Opt-Outs</p>
            <h3 className="text-2xl font-black text-red-600">12</h3>
          </div>
        </div>
        <div className="bg-card p-4 border border-border/50 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><MessageSquare className="w-6 h-6" /></div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Food Complaints</p>
            <h3 className="text-2xl font-black text-primary">2</h3>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-card rounded-2xl shadow-sm border border-border/50 overflow-hidden min-h-[500px]">
        {/* Tabs */}
        <div className="flex border-b border-border/50 bg-page/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('menu')}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-colors ${activeTab === 'menu' ? 'bg-card text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <CalendarDays className="w-4 h-4" /> Menu Planning
          </button>
          <button 
            onClick={() => setActiveTab('attendance')}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-colors ${activeTab === 'attendance' ? 'bg-card text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <User className="w-4 h-4" /> Meal Attendance
          </button>
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-colors ${activeTab === 'inventory' ? 'bg-card text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <Package className="w-4 h-4" /> Kitchen Inventory
          </button>
          <button 
            onClick={() => setActiveTab('wastage')}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-colors ${activeTab === 'wastage' ? 'bg-card text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <AlertTriangle className="w-4 h-4" /> Food Wastage
          </button>
          <button 
            onClick={() => setActiveTab('complaints')}
            className={`shrink-0 flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold transition-colors ${activeTab === 'complaints' ? 'bg-card text-[#F5A623] border-b-2 border-[#F5A623]' : 'text-[var(--text-disabled)] hover:text-secondary'}`}
          >
            <MessageSquare className="w-4 h-4" /> Feedback
          </button>
        </div>

        {activeTab === 'menu' && <OwnerFoodMenuSamplePanel />}

        {activeTab === 'attendance' && (
          <div className="p-5 animate-in fade-in">
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search student or room..." className="w-full pl-9 pr-4 py-2 border border-border rounded-xl text-sm focus:outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] bg-page" />
              </div>
              <div className="flex items-center gap-2 font-bold text-sm text-secondary">
                <span className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-full"></div> Eaten</span>
                <span className="flex items-center gap-1 ml-3"><div className="w-3 h-3 bg-red-500 rounded-full"></div> Missed / Opt-out</span>
                <span className="flex items-center gap-1 ml-3"><div className="w-3 h-3 bg-gray-300 rounded-full"></div> Pending</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-page border-y border-border/50 text-[var(--text-disabled)] text-xs uppercase tracking-wider font-bold">
                    <th className="p-4 w-24 text-center">Room</th>
                    <th className="p-4">Student</th>
                    <th className="p-4 text-center">Breakfast</th>
                    <th className="p-4 text-center">Lunch</th>
                    <th className="p-4 text-center">Dinner</th>
                    <th className="p-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {MOCK_ATTENDANCE.map((record) => (
                    <tr key={record.id} className={`transition-colors ${record.optOut ? 'bg-red-50/30' : 'hover:bg-page/50'}`}>
                      <td className="p-4 text-center">
                        <span className="w-10 h-10 rounded-full bg-[var(--bg-overlay)] border border-border flex items-center justify-center font-black text-primary mx-auto">
                          {record.room}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-primary text-sm">{record.student}</span>
                          {record.optOut && <span className="text-xs font-bold text-red-500">Opted out for the day</span>}
                        </div>
                      </td>
                      
                      {['breakfast', 'lunch', 'dinner'].map((meal) => {
                        const val = (record as any)[meal];
                        let color = 'bg-[var(--bg-overlay)] text-[var(--text-disabled)]';
                        if (val === 'Eaten') color = 'bg-green-100 text-green-700 border border-green-200';
                        if (val === 'Missed' || val === 'Opt-Out') color = 'bg-red-100 text-red-700 border border-red-200';
                        
                        return (
                          <td key={meal} className="p-4 text-center">
                            <span className={`px-3 py-1.5 text-xs font-bold rounded-lg uppercase tracking-wider ${color}`}>
                              {val}
                            </span>
                          </td>
                        );
                      })}
                      
                      <td className="p-4 text-center">
                        <button className="text-xs font-bold text-blue-600 hover:underline">Edit Counts</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'complaints' && (
          <div className="p-5 animate-in fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Complaints Panel */}
              <div className="border border-border rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500" /> Recent Food Complaints
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-page border border-border/50 rounded-xl">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-bold text-primary">Suresh Das (401)</span>
                      <span className="text-xs font-bold text-[var(--text-disabled)]">Yesterday</span>
                    </div>
                    <p className="text-sm text-secondary">"The Dal served at lunch had too much salt."</p>
                  </div>
                  <div className="p-4 bg-page border border-border/50 rounded-xl">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-bold text-primary">Aman Singh (101)</span>
                      <span className="text-xs font-bold text-[var(--text-disabled)]">2 Days Ago</span>
                    </div>
                    <p className="text-sm text-secondary">"Breakfast tea was completely cold."</p>
                  </div>
                </div>
              </div>

              {/* Opt-out Panel */}
              <div className="border border-border rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-500" /> Today's Meal Opt-Outs
                </h3>
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-red-800">Action Required for Kitchen</h4>
                    <p className="text-xs text-red-600 mt-1">12 students have opted out of meals today. Please inform the kitchen staff to cook less food to minimize wastage.</p>
                  </div>
                </div>
                
                <div className="mt-4 space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-sm font-bold text-secondary">Rahul Sharma (101)</span>
                    <span className="text-xs px-2 py-1 bg-red-100 text-red-700 font-bold rounded-lg">Full Day</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-sm font-bold text-secondary">Amit Verma (103)</span>
                    <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 font-bold rounded-lg">Dinner Only</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'inventory' && <OwnerInventoryItemsKitchenInventoryPanel />}

        {activeTab === 'wastage' && (
          <div className="p-5 animate-in fade-in">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-primary flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-red-500"/> Daily Food Wastage Log</h3>
              <button className="flex items-center gap-2 bg-[#1A3A5C] hover:bg-[#122a42] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-colors">
                <Plus className="w-4 h-4" /> Log Wastage
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-red-50 border border-red-100 p-4 rounded-xl">
                <p className="text-xs font-bold text-red-600 uppercase">Total Wastage Today</p>
                <h4 className="text-2xl font-black text-red-700">4.5 Kg</h4>
              </div>
              <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl">
                <p className="text-xs font-bold text-orange-600 uppercase">Estimated Loss</p>
                <h4 className="text-2xl font-black text-orange-700">₹ 350</h4>
              </div>
              <div className="bg-green-50 border border-green-100 p-4 rounded-xl">
                <p className="text-xs font-bold text-green-600 uppercase">Saved from Opt-outs</p>
                <h4 className="text-2xl font-black text-green-700">2.0 Kg</h4>
              </div>
            </div>
            <div className="bg-page border border-border/50 rounded-xl p-6 text-center">
              <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h4 className="font-bold text-primary">Wastage Logging System Active</h4>
              <p className="text-sm text-secondary mt-1">Start logging daily wastage per meal to analyze and reduce food waste.</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
