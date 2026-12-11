'use client';
import React, { useState } from 'react';
import { 
  Utensils, CalendarDays, ClipboardList, MessageSquareWarning, 
  ChefHat, Coffee, Sun, Moon, Pizza, Plus, Edit3, XCircle, 
  CheckCircle2, AlertTriangle, ArrowRight, X
} from 'lucide-react';
import type { MealType, FoodComplaint, TabType } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_types/ManagerFoodExecutionTypes';

interface Props { selectedComplaint: FoodComplaint; setComplaintModalOpen: (open: boolean) => void; handleForwardToCook: () => void; handleMarkResolved: () => void; }
export default function ManagerFoodExecutionComplaintModal({ selectedComplaint, setComplaintModalOpen, handleForwardToCook, handleMarkResolved }: Props) {
  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div role="dialog" aria-label="Review Food Complaint" className="bg-card w-full max-w-lg max-h-[calc(100dvh-2rem)] rounded-2xl shadow-2xl flex flex-col overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/50 bg-page/80 flex items-center justify-between">
              <h3 className="font-black text-primary flex items-center gap-2">
                <MessageSquareWarning className="w-5 h-5 text-orange-500" /> Review Food Complaint
              </h3>
              <button type="button" aria-label="Close food complaint" onClick={() => setComplaintModalOpen(false)} className="text-secondary hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              
              <div className="bg-orange-50/50 border border-orange-100 p-4 rounded-xl">
                <p className="text-sm text-orange-800 leading-relaxed font-medium">&quot;{selectedComplaint.issue}&quot;</p>
                <div className="flex items-center justify-between mt-3 text-xs text-orange-600/80 font-bold">
                  <span>From: {selectedComplaint.student} (Room {selectedComplaint.room})</span>
                  <span>{selectedComplaint.date}</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border border-border rounded-xl">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <span className="font-black text-xs">MGR</span>
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm">Manager Action Flow</h4>
                  <p className="text-xs text-secondary mt-1">Review the complaint. If it&apos;s valid regarding food quality, forward it to the Kitchen Staff/Cook for resolution.</p>
                </div>
              </div>

              <textarea aria-label="Add manager's internal note (optional)" 
                placeholder="Add manager's internal note (optional)..." 
                rows={2}
                className="w-full px-4 py-3 bg-input border border-border rounded-xl text-sm font-medium focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              ></textarea>
            </div>

            <div className="p-4 border-t border-border/50 bg-page flex flex-wrap items-center justify-end gap-3 shrink-0">
              {selectedComplaint.status !== 'Resolved' && (
                <button 
                  onClick={handleForwardToCook}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <ChefHat className="w-4 h-4" /> Forward to Cook
                </button>
              )}
              <button 
                onClick={handleMarkResolved}
                className="px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> Mark as Resolved
              </button>
            </div>
          </div>
        </div>
  );
}
