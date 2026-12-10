// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerInventoryItemsSeedRecords(PROP_1_ID: string, PROP_2_ID: string, now: string) {
  return [
    { id: 'inv_i_1', propertyId: PROP_1_ID, name: 'Rice', unit: 'kg', quantity: 50, minStock: 20, category: 'grocery', lastRestocked: now, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_i_2', propertyId: PROP_1_ID, name: 'Dal', unit: 'kg', quantity: 15, minStock: 10, category: 'grocery', lastRestocked: now, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_i_3', propertyId: PROP_1_ID, name: 'Cooking Oil', unit: 'L', quantity: 8, minStock: 5, category: 'grocery', lastRestocked: now, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_i_4', propertyId: PROP_1_ID, name: 'Detergent', unit: 'kg', quantity: 3, minStock: 5, category: 'cleaning', lastRestocked: now, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'inv_i_5', propertyId: PROP_2_ID, name: 'Rice', unit: 'kg', quantity: 30, minStock: 15, category: 'grocery', lastRestocked: now, createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
