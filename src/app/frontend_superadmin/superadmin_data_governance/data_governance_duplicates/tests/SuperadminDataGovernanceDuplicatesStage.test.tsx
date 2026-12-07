import { describe,expect,it } from 'vitest';
import { renderHook,act } from '@testing-library/react';
import { useSuperadminDataGovernanceDuplicatesStage } from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/hooks/useSuperadminDataGovernanceDuplicatesStage';
describe('duplicate review preview',()=>{it('transitions locally without persisting changes',()=>{const {result}=renderHook(()=>useSuperadminDataGovernanceDuplicatesStage());expect(result.current.stage).toBe('detect');act(()=>result.current.showReview());expect(result.current.stage).toBe('review');act(()=>result.current.showDetect());expect(result.current.stage).toBe('detect');});});
