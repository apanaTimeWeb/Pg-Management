'use client';
import React, { useState } from 'react';
import { 
  Utensils, CalendarDays, ClipboardList, MessageSquareWarning, 
  ChefHat, Coffee, Sun, Moon, Pizza, Plus, Edit3, XCircle, 
  CheckCircle2, AlertTriangle, ArrowRight, X
} from 'lucide-react';
import type { MealType, FoodComplaint, TabType } from '@/app/frontend_manager/manager_food/food_execution/manager_food_execution_types/ManagerFoodExecutionTypes';

interface Props { complaints: FoodComplaint[]; handleReviewComplaint: (complaint: FoodComplaint) => void; }
export default function ManagerFoodExecutionComplaints({ complaints, handleReviewComplaint }: Props) {
  return (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-page/50 border-b border-border/50">
                      <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Date</th>
                      <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Student (Room)</th>
                      <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Complaint</th>
                      <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider">Status</th>
                      <th className="py-3 px-6 text-xs font-black text-secondary uppercase tracking-wider text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {complaints.map(comp => (
                      <tr key={comp.id} className="border-b border-border/30 hover:bg-page/40 transition-colors">
                        <td className="py-4 px-6 text-secondary">{comp.date}</td>
                        <td className="py-4 px-6 font-bold text-primary">{comp.student} <span className="text-xs text-secondary font-medium ml-1">(Rm {comp.room})</span></td>
                        <td className="py-4 px-6 text-primary max-w-xs truncate">{comp.issue}</td>
                        <td className="py-4 px-6">
                          <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${
                            comp.status === 'Review Pending' ? 'bg-orange-100 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800' :
                            comp.status === 'Sent to Cook' ? 'bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800' :
                            'bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800'
                          }`}>
                            {comp.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button 
                            onClick={() => handleReviewComplaint(comp)}
                            className="px-3 py-1.5 bg-card border border-border text-secondary hover:text-indigo-600 hover:border-indigo-200 rounded-lg text-xs font-bold transition-all shadow-sm"
                          >
                            Review
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
  );
}
