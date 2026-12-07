import { describe, expect, it } from 'vitest';
import { resolveSuperadminSourceView, superadminExtractedWorkflowHref, superadminSourceRouteHref } from '@/app/frontend_superadmin/SuperadminSourceViewRoutes';

describe('role-host source view routing', () => {
  const allowed = ['all','pending'];
  it('uses the canonical workspace by default and for invalid or repeated tabs', () => {
    for (const params of [{}, {tab:'unknown'}, {tab:['pending','all']}, {view:['records','workspace']}, {view:['records','workspace'],tab:'pending'}]) {
      expect(resolveSuperadminSourceView(params,allowed)).toEqual({workspace:true,tab:undefined});
    }
  });
  it('retains valid tabs and explicit archive opt-in', () => {
    expect(resolveSuperadminSourceView({tab:'pending'},allowed)).toEqual({workspace:true,tab:'pending'});
    expect(resolveSuperadminSourceView({view:'records',tab:'pending'},allowed)).toEqual({workspace:false,tab:'pending'});
  });
  it('keeps all query values in domain alias redirects', () => {
    expect(superadminSourceRouteHref('/existing-route',{tab:['add','all'],view:'records',page:'2'})).toBe('/existing-route?tab=add&tab=all&view=records&page=2');
  });
  it('preserves non-tab query values in extracted workflow redirects', () => {
    expect(superadminExtractedWorkflowHref('/existing-route',{tab:'add',search:'A & B',filter:['a','b'],empty:'',absent:undefined})).toBe('/existing-route?search=A+%26+B&filter=a&filter=b&empty=');
    expect(superadminExtractedWorkflowHref('/existing-route',{tab:'add'})).toBe('/existing-route');
  });
});
