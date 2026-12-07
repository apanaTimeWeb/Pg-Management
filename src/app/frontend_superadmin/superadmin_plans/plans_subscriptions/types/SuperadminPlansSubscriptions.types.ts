export interface SuperadminPlansSubscriptionsPlan {
  id: string;
  name: string;
  price: number;
  maxProperties: number;
  maxBeds: number;
  maxStaff: number;
  features: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  isDeleted: boolean;
}

// Component Props Interfaces
export interface SuperadminPlansSubscriptionsHeaderProps {
  // Empty for now, but ready for future expansion like 'Create Plan'
}

export interface SuperadminPlansSubscriptionsCardProps {
  plan: SuperadminPlansSubscriptionsPlan;
  onEditClick: (plan: SuperadminPlansSubscriptionsPlan) => void;
}

export interface SuperadminPlansSubscriptionsGridProps {
  plans: SuperadminPlansSubscriptionsPlan[];
  loading: boolean;
  onEditClick: (plan: SuperadminPlansSubscriptionsPlan) => void;
}

export type SuperadminPlansSubscriptionsLegacyDraft = Pick<SuperadminPlansSubscriptionsPlan, 'price' | 'maxProperties' | 'maxBeds' | 'maxStaff'>;

export interface SuperadminPlansSubscriptionsEditModalProps {
  editPlan: SuperadminPlansSubscriptionsPlan | null;
  setEditPlan: React.Dispatch<React.SetStateAction<SuperadminPlansSubscriptionsPlan | null>>;
  onSave: (draft: SuperadminPlansSubscriptionsLegacyDraft) => void;
}
