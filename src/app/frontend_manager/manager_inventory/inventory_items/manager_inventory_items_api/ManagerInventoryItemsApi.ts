// @ts-nocheck
import { db } from '@/lib/storage/db';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { createId } from '@/lib/utils/id';

import type { BaseEntity } from '@/lib/storage/db';
export const listInventory = (propertyId: string) => {
                return db.getAll<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.INVENTORY).filter(i => i.propertyId === propertyId && !i.isDeleted);
              };

export const updateInventory = (id: string, qtyDelta: number, managerId: string) => {
                            const item = db.getById<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.INVENTORY, id);
                if (item) {
                                                      db.update<BaseEntity & { propertyId?: string; isDeleted?: boolean; [key: string]: unknown }>(STORAGE_KEYS.INVENTORY, id, { 
                                quantity: Math.max(0, (item.quantity as number) + qtyDelta),
                                                                updatedAt: new Date().toISOString(),
                                                                        updatedBy: managerId
                                          });
                }
                    };

export const addInventoryItem = (data: { propertyId: string, name: string, quantity: number, threshold: number, category: string, managerId: string }) => {
                    db.insert(STORAGE_KEYS.INVENTORY, {
                                          id: createId('inv'),
                        ...data,
                                                createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), createdBy: ((data as Record<string, unknown>).managerId as string | undefined) as string | undefined as string | undefined, updatedBy: ((data as Record<string, unknown>).managerId as string | undefined) as string | undefined as string | undefined, isDeleted: false
            });
                    };
