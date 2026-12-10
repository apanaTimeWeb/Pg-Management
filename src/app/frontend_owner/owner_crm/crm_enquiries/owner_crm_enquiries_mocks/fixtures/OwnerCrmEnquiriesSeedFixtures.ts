// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerCrmEnquiriesSeedRecords(PROP_1_ID: string, PROP_2_ID: string, thisMonth: string, now: string) {
  return [
    { id: 'enq_1', propertyId: PROP_1_ID, name: 'Rahul Gupta', phone: '9111000001', email: 'rahul.g@example.com', status: 'Interested', source: 'Website', expectedMoveIn: `${thisMonth}-15`, notes: 'Looking for double room', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'enq_2', propertyId: PROP_1_ID, name: 'Amit Joshi', phone: '9111000002', email: 'amit.j@example.com', status: 'Visited', source: 'Referral', expectedMoveIn: `${thisMonth}-20`, notes: 'Visited on Saturday, liked the facilities', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'enq_3', propertyId: PROP_2_ID, name: 'Sneha Pillai', phone: '9111000003', email: 'sneha@example.com', status: 'Interested', source: 'Social Media', expectedMoveIn: `${thisMonth}-10`, notes: 'Wants single AC room', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'enq_4', propertyId: PROP_1_ID, name: 'Deepak Rao', phone: '9111000004', email: 'deepak@example.com', status: 'Dropped', source: 'Walk-in', expectedMoveIn: null, notes: 'Found another PG', createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
