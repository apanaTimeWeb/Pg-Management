import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ManagerInventoryItemsFilters from '../manager_inventory_items_components/ManagerInventoryItemsFilters';

describe('Manager inventory filter accessibility', () => {
  it('exposes the selected category and preserves search and category callbacks', () => {
    const setSelectedCategory = vi.fn();
    const setSearchTerm = vi.fn();
    render(<ManagerInventoryItemsFilters selectedCategory="All" setSelectedCategory={setSelectedCategory} searchTerm="" setSearchTerm={setSearchTerm} />);
    expect(screen.getByRole('button', { name: 'All' }).getAttribute('aria-pressed')).toBe('true');
    const cleaning = screen.getByRole('button', { name: 'Cleaning' });
    expect(cleaning.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(cleaning);
    expect(setSelectedCategory).toHaveBeenCalledTimes(1);
    expect(setSelectedCategory).toHaveBeenCalledWith('Cleaning');
    fireEvent.change(screen.getByRole('textbox', { name: 'Search items' }), { target: { value: 'soap' } });
    expect(setSearchTerm).toHaveBeenCalledWith('soap');
  });
});
