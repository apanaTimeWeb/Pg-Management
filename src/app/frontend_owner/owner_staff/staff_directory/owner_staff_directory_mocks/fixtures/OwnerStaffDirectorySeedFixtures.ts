// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerStaffDirectorySeedRecords(PROP_1_ID: string, PROP_2_ID: string, OWNER_ID: string, now: string) {
  return [
    { id: 'staff_1', userId: 'staff_u1', name: 'Ramesh Babu', role: 'manager', phone: '8001234501', email: 'ramesh@spg.com', assignedPropertyIds: [PROP_1_ID], salary: 25000, salaryStatus: 'Paid', status: 'Active', propertyId: PROP_1_ID, ownerId: OWNER_ID, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'staff_2', userId: 'staff_u2', name: 'Suresh Cook', role: 'cook', phone: '8001234502', email: 'suresh@spg.com', assignedPropertyIds: [PROP_1_ID], salary: 15000, salaryStatus: 'Pending', status: 'Active', propertyId: PROP_1_ID, ownerId: OWNER_ID, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'staff_3', userId: 'staff_u3', name: 'Meena Devi', role: 'warden', phone: '8001234503', email: 'meena@spg.com', assignedPropertyIds: [PROP_2_ID], salary: 18000, salaryStatus: 'Paid', status: 'Active', propertyId: PROP_2_ID, ownerId: OWNER_ID, createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'staff_4', userId: 'staff_u4', name: 'Lakshmi Helper', role: 'housekeeping', phone: '8001234504', email: 'lakshmi@spg.com', assignedPropertyIds: [PROP_1_ID, PROP_2_ID], salary: 10000, salaryStatus: 'Paid', status: 'Active', propertyId: PROP_1_ID, ownerId: OWNER_ID, createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
