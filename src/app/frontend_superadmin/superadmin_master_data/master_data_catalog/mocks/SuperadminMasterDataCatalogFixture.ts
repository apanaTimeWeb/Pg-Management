import type {SuperadminMasterDataCatalogRecords} from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/types/superadmin_master_data_catalog.types';
export const SuperadminMasterDataCatalogFixture:SuperadminMasterDataCatalogRecords={
    pgTypes: [ { id: 1, name: 'Boys PG', code: 'BPG', status: 'Active' }, { id: 2, name: 'Girls PG', code: 'GPG', status: 'Active' }, { id: 3, name: 'Co-ed PG', code: 'CPG', status: 'Inactive' } ],
    roomTypes: [ { id: 1, name: 'Single AC', code: 'SAC', status: 'Active' }, { id: 2, name: 'Double Non-AC', code: 'DNAC', status: 'Active' } ],
    facilities: [ { id: 1, name: 'WiFi', code: 'WFI', status: 'Active' }, { id: 2, name: 'Laundry', code: 'LND', status: 'Active' }, { id: 3, name: 'Gym', code: 'GYM', status: 'Inactive' } ],
    paymentModes: [ { id: 1, name: 'UPI', code: 'UPI', status: 'Active' }, { id: 2, name: 'Credit Card', code: 'CC', status: 'Active' }, { id: 3, name: 'Cash', code: 'CASH', status: 'Active' } ],
    complaints: [ { id: 1, name: 'Plumbing', code: 'PLM', status: 'Active' }, { id: 2, name: 'Electrical', code: 'ELE', status: 'Active' } ]
  };
