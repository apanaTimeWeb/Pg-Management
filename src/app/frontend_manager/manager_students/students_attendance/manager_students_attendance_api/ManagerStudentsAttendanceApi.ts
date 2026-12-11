// @ts-nocheck
import { db } from '@/lib/storage/db';
import { createId } from '@/lib/utils/id';
import type { BaseEntity } from '@/lib/storage/db';

export const listStudentAttendanceToday = (propertyId: string) => {
                                            const today = new Date().toISOString().split('T')[0];
                    return db.getAll<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>('spg_student_attendance').filter(a => a.propertyId === propertyId && a.date === today && !a.isDeleted);
                    };

export const markStudentAttendance = (studentId: string, propertyId: string, status: 'Present' | 'Absent' | 'On Leave', managerId: string) => {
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
                      };
