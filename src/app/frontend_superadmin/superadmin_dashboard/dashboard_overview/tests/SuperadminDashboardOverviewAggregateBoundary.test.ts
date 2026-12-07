import { describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useSuperadminDashboardOverviewData } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/hooks/useSuperadminDashboardOverviewData';
describe('dashboard aggregate boundary',()=>{it('does not read browser records without explicit display input',()=>{const read=vi.spyOn(Storage.prototype,'getItem');try{const {result}=renderHook(()=>useSuperadminDashboardOverviewData());expect(result.current.data).toBeNull();expect(result.current.error).toMatch(/verified authorized service/);expect(read).not.toHaveBeenCalled();}finally{read.mockRestore();}});});
