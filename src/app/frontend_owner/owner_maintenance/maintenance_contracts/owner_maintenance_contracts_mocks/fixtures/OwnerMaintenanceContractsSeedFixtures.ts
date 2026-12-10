// Existing browser demo seed records; evaluated only when the host seed calls this factory.
export function createOwnerMaintenanceContractsSeedRecords(PROP_1_ID: string, PROP_2_ID: string, now: string) {
  return [
    { id: 'amc_1', propertyId: PROP_1_ID, vendor: 'ABC AC Services', service: 'AC Maintenance', amount: 50000, startDate: '2024-01-01', endDate: '2024-12-31', status: 'Active', nextServiceDate: '2024-10-01', frequency: 'Monthly', contactPhone: '9000001111', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'amc_2', propertyId: PROP_1_ID, vendor: 'XYZ Elevator Co.', service: 'Elevator Service', amount: 30000, startDate: '2024-01-01', endDate: '2024-12-31', status: 'Active', nextServiceDate: '2024-10-15', frequency: 'Quarterly', contactPhone: '9000002222', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'amc_3', propertyId: PROP_1_ID, vendor: 'DEF Pest Control', service: 'Pest Control', amount: 12000, startDate: '2024-01-01', endDate: '2024-09-30', status: 'Expiring', nextServiceDate: '2024-09-25', frequency: 'Quarterly', contactPhone: '9000003333', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'amc_4', propertyId: PROP_1_ID, vendor: 'GHI Security Systems', service: 'CCTV System', amount: 15000, startDate: '2023-01-01', endDate: '2024-08-31', status: 'Expired', nextServiceDate: null, frequency: 'Annual', contactPhone: '9000004444', createdAt: now, updatedAt: now, isDeleted: false },
    { id: 'amc_5', propertyId: PROP_2_ID, vendor: 'CleanPro Services', service: 'Deep Cleaning', amount: 18000, startDate: '2024-01-01', endDate: '2024-12-31', status: 'Active', nextServiceDate: '2024-10-20', frequency: 'Monthly', contactPhone: '9000005555', createdAt: now, updatedAt: now, isDeleted: false },
  ];
}
