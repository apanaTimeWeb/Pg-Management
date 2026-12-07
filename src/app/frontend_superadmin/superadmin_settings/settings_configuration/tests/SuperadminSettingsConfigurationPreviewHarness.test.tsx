import { SuperadminSettingsConfigurationMain } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationMain';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SuperadminSettingsConfigurationPreviewHarness } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/tests/harness/SuperadminSettingsConfigurationPreviewHarness';
describe('settings/settings_configuration source preview', () => {
  it('renders the existing domain workspace without a sibling business screen', () => {
    render(<SuperadminSettingsConfigurationPreviewHarness/>);
    expect(screen.getByRole('heading', { name: "Global Configuration" })).toBeTruthy();
  });
  it('renders the existing security view from its route parameter', () => {
    render(<SuperadminSettingsConfigurationPreviewHarness tab="security"/>);
    expect(screen.getByRole('heading', { name: "Security & Access Controls" })).toBeTruthy();
  });
  it('delegates hosted view changes without replacing the current route selection locally', () => {
    const onViewChange = vi.fn();
    const { rerender } = render(<SuperadminSettingsConfigurationMain tab="platform" onViewChange={onViewChange}/>);
    fireEvent.click(screen.getByRole('button',{name:"Security Policy"}));
    expect(onViewChange).toHaveBeenCalledWith("security");
    expect(screen.queryByRole('heading',{name:"Security & Access Controls"})).toBeNull();
    rerender(<SuperadminSettingsConfigurationMain tab="security" onViewChange={onViewChange}/>);
    expect(screen.getByRole('heading',{name:"Security & Access Controls"})).toBeTruthy();
  });
});

it('gives each notification preview checkbox a distinct accessible name',()=>{
 render(<SuperadminSettingsConfigurationPreviewHarness tab="notifications"/>);
 expect(screen.getByRole('checkbox',{name:'New PG Registration: Email'})).toBeTruthy();
 expect(screen.getByRole('checkbox',{name:'New PG Registration: SMS'})).toBeTruthy();
 expect(screen.getByRole('checkbox',{name:'PG Approval: WhatsApp'})).toBeTruthy();
});
