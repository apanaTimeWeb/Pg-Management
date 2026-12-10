// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerMaintenancePreventiveSeedRecords(PROP_1_ID: string, thisMonth: string, now: string) {
  return [
    { id: 'prev_1', propertyId: PROP_1_ID, asset: 'AC Units', task: 'Filter Cleaning', frequency: 'Monthly', lastDone: thisMonth + '-01', nextDue: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0], status: 'Scheduled', createdAt: now, updatedAt: now },
    { id: 'prev_2', propertyId: PROP_1_ID, asset: 'Elevator', task: 'Full Service', frequency: 'Quarterly', lastDone: '2024-07-15', nextDue: '2024-10-15', status: 'Scheduled', createdAt: now, updatedAt: now },
    { id: 'prev_3', propertyId: PROP_1_ID, asset: 'Fire Safety System', task: 'Inspection', frequency: 'Monthly', lastDone: thisMonth + '-05', nextDue: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0], status: 'Completed', createdAt: now, updatedAt: now },
    { id: 'prev_4', propertyId: PROP_1_ID, asset: 'Water Tank', task: 'Cleaning', frequency: 'Bi-annual', lastDone: '2024-04-01', nextDue: '2024-10-01', status: 'Due Soon', createdAt: now, updatedAt: now },
    { id: 'prev_5', propertyId: PROP_2_ID, asset: 'Generator', task: 'Oil Change & Service', frequency: 'Quarterly', lastDone: '2024-06-01', nextDue: '2024-09-01', status: 'Overdue', createdAt: now, updatedAt: now },
  ];
}
