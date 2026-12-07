// @ts-nocheck
// RESPONSIBILITY: Renders the SuperadminFeatureFlagsControlsHeader component.
import React from 'react';

import type { SuperadminFeatureFlagsControlsHeaderProps } from '@/app/frontend_superadmin/superadmin_feature_flags/feature_flags_controls/types/SuperadminFeatureFlagsControls.types';

export const SuperadminFeatureFlagsControlsHeader: React.FC<SuperadminFeatureFlagsControlsHeaderProps> = () => {
  return (
    <div>
      <h1 className="text-[22px] font-bold text-primary">Feature Flags</h1>
      <p className="text-secondary text-sm">Manage experimental and premium features per owner.</p>
    </div>
  );
};
