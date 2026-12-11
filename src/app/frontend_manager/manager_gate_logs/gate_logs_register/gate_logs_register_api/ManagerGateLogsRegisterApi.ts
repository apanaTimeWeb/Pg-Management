// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';

import type { BaseEntity } from '@/lib/storage/db';
export const listGateLogs = (propertyId: string) => {
                                        return db.getAll<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.GATE_LOGS).filter(g => g.propertyId === propertyId && !g.isDeleted).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          };

export const addGateLog = (data: { propertyId: string, studentId: string, type: 'entry' | 'exit', isLate: boolean, managerId: string }) => {
                        db.insert(STORAGE_KEYS.GATE_LOGS, {
                              id: createId('gat'),
                                                      ...data,
                                                timestamp: new Date().toISOString(),
                        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: ((data as Record<string, unknown>).managerId as string | undefined) as string | undefined as string | undefined, updatedBy: ((data as Record<string, unknown>).managerId as string | undefined) as string | undefined as string | undefined, isDeleted: false
                            });
                  };
