import type { SuperadminMasterDataCatalogDraft, SuperadminMasterDataCatalogRecord } from '@/app/frontend_superadmin/superadmin_master_data/master_data_catalog/types/SuperadminMasterDataCatalog.types';

export interface SuperadminMasterDataCatalogFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: SuperadminMasterDataCatalogDraft) => string | null;
  editData: SuperadminMasterDataCatalogRecord | null;
  activeMasterLabel: string;
}
