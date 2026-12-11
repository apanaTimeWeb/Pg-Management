// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';
import { financeApi } from '@/app/frontend_owner/owner_lib/owner_api/OwnerFinance';

import type { BaseEntity } from '@/lib/storage/db';
import { listGateLogs, addGateLog } from '@/app/frontend_manager/manager_gate_logs/gate_logs_register/gate_logs_register_api/ManagerGateLogsRegisterApi';
import { listInventory, updateInventory, addInventoryItem } from '@/app/frontend_manager/manager_inventory/inventory_items/inventory_items_api/ManagerInventoryItemsApi';
import { listVisitors, updateVisitorStatus } from '@/app/frontend_manager/manager_visitors/visitors_register/visitors_register_api/ManagerVisitorsRegisterApi';
import { listBroadcasts, createBroadcast } from '@/app/frontend_manager/manager_broadcasts/broadcasts_announcements/broadcasts_announcements_api/ManagerBroadcastsAnnouncementsApi';
import { listDocuments } from '@/app/frontend_manager/manager_students/students_documents/students_documents_api/ManagerStudentsDocumentsApi';
export const managerOperationsApi = {
  // Visitors
  listVisitors,
  updateVisitorStatus,
            // Attendance (Students)
                          listStudents: (propertyId: string) => {
                                if (!propertyId) return [];
                                type StudentEntity = BaseEntity & { propertyId: string; isDeleted: boolean; status: string; userId: string; roomId: string; duesAmount: number; pgScore: number; rentAmount: number };
                                const profiles = db.getAll<StudentEntity>(STORAGE_KEYS.STUDENTS).filter(s => s.propertyId === propertyId && s.status === 'active' && !s.isDeleted);
                                            const users = db.getAll<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.USERS);
                                const rooms = db.getAll<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.ROOMS);
                                        return profiles.map(p => {
                                          const user = users.find(u => u.id === p.userId);
                                    const room = rooms.find(r => r.id === p.roomId);
                                                      return { profile: p, user: { id: user?.id || '', name: (user?.name as string) || 'Unknown', phone: (user?.phone as string) || '', email: (user?.email as string) || '' }, roomNumber: (room?.number as string) || (room?.roomNumber as string) || '' };
                                    });
                },
                      listStudentAttendanceToday: (propertyId: string) => {
                                            const today = new Date().toISOString().split('T')[0];
                    return db.getAll<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>('spg_student_attendance').filter(a => a.propertyId === propertyId && a.date === today && !a.isDeleted);
                    },
                markStudentAttendance: (studentId: string, propertyId: string, status: 'Present' | 'Absent' | 'On Leave', managerId: string) => {
                                            const today = new Date().toISOString().split('T')[0];
                                    const existing = db.getAll<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>('spg_student_attendance').find(a => a.studentId === studentId && a.date === today && !a.isDeleted);
                                        if (existing) {
                        db.update<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>('spg_student_attendance', existing.id, { status, updatedBy: managerId as string | undefined as string | undefined, updatedAt: new Date().toISOString() });
                                } else {
                                                                  db.insert('spg_student_attendance', {
                                                                        id: createId('att'), studentId, propertyId, date: today, status,
                                                        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: managerId as string | undefined as string | undefined, updatedBy: managerId as string | undefined as string | undefined, isDeleted: false
                                                      });
                                            }
                      },
                // Gate Logs
  listGateLogs,
  addGateLog,
            // Broadcasts
  listBroadcasts,
  createBroadcast,
        // Documents
  listDocuments,
                // Inventory
  listInventory,
  updateInventory,
  addInventoryItem,
              // Complaints
                listComplaints: (propertyId: string) => {
                                    return db.getAll<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.COMPLAINTS).filter(c => c.propertyId === propertyId && !c.isDeleted).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                  },
                  updateComplaintStatus: (id: string, status: string, managerId: string) => {
                            db.update<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.COMPLAINTS, id, { status, updatedAt: new Date().toISOString(), updatedBy: managerId as string | undefined });
          },
                      resolveComplaintWithCost: (id: string, cost: number, notes: string, managerId: string) => {
                    const complaint = db.getById<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.COMPLAINTS, id);
                                if (!complaint) return;
                            db.update<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.COMPLAINTS, id, { 
                                          status: 'Resolved', 
                                                                        repairCost: cost, 
                                                      resolutionNotes: notes, 
                                          resolvedAt: new Date().toISOString(),
                                                updatedAt: new Date().toISOString(), 
                                    updatedBy: managerId as string | undefined 
                            });
                            if (cost > 0) {
                                                      financeApi.createExpense({
                                                                                propertyId: complaint.propertyId,
                                                                                        category: 'maintenance',
                                                        amount: cost,
                                                                        description: `Maintenance: ${complaint.title || complaint.category} (Room ${complaint.roomNumber || 'N/A'})${notes ? ' - ' + notes : ''}`
                                          }, managerId);
                                    }
          },
          assignComplaint: (id: string, staffId: string, managerId: string) => {
                            db.update<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.COMPLAINTS, id, { assignedTo: staffId, updatedAt: new Date().toISOString(), updatedBy: managerId as string | undefined });
                }
};