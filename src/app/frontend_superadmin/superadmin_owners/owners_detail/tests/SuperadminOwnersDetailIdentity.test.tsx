import {describe,expect,it} from 'vitest';
import {renderHook} from '@testing-library/react';
import {SuperadminUseSuperAdminOwnerProfileData} from '@/app/frontend_superadmin/superadmin_owners/owners_detail/hooks/SuperadminUseSuperAdminOwnerProfileData';
describe('owner detail identity',()=>{it('does not fall back to a different owner',()=>{const {result}=renderHook(()=>SuperadminUseSuperAdminOwnerProfileData('unmatched-owner'));expect(result.current.data).toBeNull();});it('returns only the requested fixture identity',()=>{const {result}=renderHook(()=>SuperadminUseSuperAdminOwnerProfileData('2'));expect(result.current.data?.owner.id).toBe('2');});});
