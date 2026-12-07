'use client';
import { useState } from 'react';
import type { SuperadminDataGovernanceDuplicatesStage } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/types/superadmin_data_governance_duplicates.types';
export function useSuperadminDataGovernanceDuplicatesStage(initialStage: SuperadminDataGovernanceDuplicatesStage = 'detect') {
  const [stage,setStage]=useState<SuperadminDataGovernanceDuplicatesStage>(initialStage);
  return {stage, showDetect:()=>setStage('detect'), showReview:()=>setStage('review')};
}
