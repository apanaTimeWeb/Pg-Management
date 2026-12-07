import {describe,expect,it} from 'vitest';
import {filterSuperadminPropertiesPortfolio} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/utils/SuperadminPropertiesPortfolioFilter';
import {SuperadminPropertiesPortfolioFixture} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/mocks/SuperadminPropertiesPortfolioFixture';
import { superadminPropertiesPortfolioOccupancyPercent } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/utils/superadmin_properties_portfolio_occupancy.utils';
import { maskSuperadminPropertiesPortfolioPhone } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/utils/superadmin_properties_portfolio_contact.utils';
describe('portfolio sample filter',()=>{it('preserves the shared suspended and expired view',()=>expect(filterSuperadminPropertiesPortfolio(SuperadminPropertiesPortfolioFixture,'suspended','').map(x=>x.id)).toEqual(['PG-003','PG-005']));it('combines the existing status and search criteria',()=>expect(filterSuperadminPropertiesPortfolio(SuperadminPropertiesPortfolioFixture,'all','Delhi').map(x=>x.id)).toEqual(['PG-002']));});

describe('portfolio occupancy presentation',()=>{
  it('handles zero, invalid and over-capacity counts without invalid CSS widths',()=>{
    expect(superadminPropertiesPortfolioOccupancyPercent(0,0)).toBeNull();
    expect(superadminPropertiesPortfolioOccupancyPercent(-1,10)).toBeNull();
    expect(superadminPropertiesPortfolioOccupancyPercent(1,Infinity)).toBeNull();
    expect(superadminPropertiesPortfolioOccupancyPercent(NaN,10)).toBeNull();
    expect(superadminPropertiesPortfolioOccupancyPercent(0,10)).toBe(0);
    expect(superadminPropertiesPortfolioOccupancyPercent(5,10)).toBe(50);
    expect(superadminPropertiesPortfolioOccupancyPercent(15,10)).toBe(100);
  });
});

it('masks full, short and malformed property contact numbers',()=>{
 expect(maskSuperadminPropertiesPortfolioPhone('+91 9876543210')).toBe('•••• 3210');
 expect(maskSuperadminPropertiesPortfolioPhone('1234')).toBe('••••');
 expect(maskSuperadminPropertiesPortfolioPhone('')).toBe('—');
});
