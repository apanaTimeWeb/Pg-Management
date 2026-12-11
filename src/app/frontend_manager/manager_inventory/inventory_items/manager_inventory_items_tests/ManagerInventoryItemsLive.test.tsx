import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ManagerInventoryItemsLive } from '../manager_inventory_items_components/manager_inventory_items_views/ManagerInventoryItemsLive';
describe('inactive inventory view form contract',()=>{
 it('preserves numeric parsing and existing form fields',()=>{const formData={name:'Bulbs',quantity:'2',threshold:'1',category:'Maintenance'};const setFormData=vi.fn();const handleAdd=vi.fn((e: React.FormEvent)=>e.preventDefault());render(<ManagerInventoryItemsLive inventory={[]} handleUpdateQty={vi.fn()} formData={formData} setFormData={setFormData} handleAdd={handleAdd}/>);fireEvent.change(screen.getByPlaceholderText('e.g. Light Bulbs'),{target:{value:'Cable'}});expect(setFormData).toHaveBeenLastCalledWith({...formData,name:'Cable'});fireEvent.change(screen.getAllByRole('spinbutton')[0]!,{target:{value:'7'}});expect(setFormData).toHaveBeenLastCalledWith({...formData,quantity:7});fireEvent.change(screen.getByRole('combobox'),{target:{value:'Misc'}});expect(setFormData).toHaveBeenLastCalledWith({...formData,category:'Misc'});});
});
