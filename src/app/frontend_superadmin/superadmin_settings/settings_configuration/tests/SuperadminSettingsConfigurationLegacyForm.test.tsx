import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { SuperadminSettingsConfigurationForm } from '@/app/frontend_superadmin/superadmin_settings/settings_configuration/components/SuperadminSettingsConfigurationForm';
describe('legacy settings form',()=>{it('rejects negative notice days and submits only validated settings fields',async()=>{const settings={id:'demo',otpEnabled:false,defaultNightEntryTime:'22:00',defaultNoticeDays:30,supportPhone:'',maintenanceMode:false,whatsappEnabled:false,createdAt:'',updatedAt:'',createdBy:'demo',updatedBy:'demo',isDeleted:false};const handleSave=vi.fn();render(<SuperadminSettingsConfigurationForm settings={settings} setSettings={vi.fn()} handleSave={handleSave} saving={false}/>);fireEvent.change(screen.getByLabelText(/Default Notice Period/),{target:{value:'-1'}});fireEvent.click(screen.getByRole('button',{name:'Save Settings'}));expect(await screen.findByText('Enter a non-negative whole number.')).toBeTruthy();expect(handleSave).not.toHaveBeenCalled();fireEvent.change(screen.getByLabelText(/Default Notice Period/),{target:{value:'14'}});fireEvent.click(screen.getByRole('button',{name:'Save Settings'}));await waitFor(()=>expect(handleSave).toHaveBeenCalled());const draft=handleSave.mock.calls[0]?.[0];expect(draft).toMatchObject({defaultNoticeDays:14});expect(draft).not.toHaveProperty('id');});});

it('warns before unload for dirty settings and allows an explicit local reset',()=>{
 const settings={id:'demo',otpEnabled:false,defaultNightEntryTime:'22:00',defaultNoticeDays:30,supportPhone:'',maintenanceMode:false,whatsappEnabled:false,createdAt:'',updatedAt:'',createdBy:'demo',updatedBy:'demo',isDeleted:false};
 render(<SuperadminSettingsConfigurationForm settings={settings} setSettings={vi.fn()} handleSave={vi.fn()} saving={false}/>);
 fireEvent.change(screen.getByLabelText(/Default Notice Period/),{target:{value:'14'}});
 const dirty=new Event('beforeunload',{cancelable:true});window.dispatchEvent(dirty);expect(dirty.defaultPrevented).toBe(true);
 fireEvent.click(screen.getByRole('button',{name:'Reset draft'}));
 expect(screen.getByLabelText(/Default Notice Period/)).toHaveProperty('valueAsNumber',30);
 const clean=new Event('beforeunload',{cancelable:true});window.dispatchEvent(clean);expect(clean.defaultPrevented).toBe(false);
});
