'use client';
import { useState } from 'react';
import type { SuperadminDataGovernanceDuplicatesStage } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/types/SuperadminDataGovernanceDuplicates.types';
export function useSuperadminDataGovernanceDuplicatesStage() {
  const [stage,setStage]=useState<SuperadminDataGovernanceDuplicatesStage>('detect');
  return {stage, showDetect:()=>setStage('detect'), showReview:()=>setStage('review')};
}
