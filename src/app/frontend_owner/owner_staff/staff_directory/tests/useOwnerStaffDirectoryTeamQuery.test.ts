import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useOwnerStaffDirectoryTeamQuery } from '@/app/frontend_owner/owner_staff/staff_directory/hooks/useOwnerStaffDirectoryTeamQuery';

beforeEach(() => vi.useFakeTimers());
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('Private team query state', () => {
  it('debounces only the latest input and resets pagination immediately', () => {
    const { result } = renderHook(useOwnerStaffDirectoryTeamQuery);
    act(() => result.current.setPage(3));
    act(() => result.current.setSearch('fixture-phone'));
    expect(result.current.page).toBe(1);
    expect(result.current.debouncedSearch).toBe('');
    act(() => vi.advanceTimersByTime(200));
    act(() => result.current.setSearch('fixture-name'));
    act(() => vi.advanceTimersByTime(299));
    expect(result.current.debouncedSearch).toBe('');
    act(() => vi.advanceTimersByTime(1));
    expect(result.current.debouncedSearch).toBe('fixture-name');
  });
  it('does not write private searches to the URL or browser storage', () => {
    const url = window.location.href;
    const storage = vi.spyOn(Storage.prototype, 'setItem');
    const history = vi.spyOn(window.history, 'replaceState');
    try {
      const { result } = renderHook(useOwnerStaffDirectoryTeamQuery);
      act(() => result.current.setSearch('synthetic-contact'));
      act(() => vi.advanceTimersByTime(300));
      expect(window.location.href).toBe(url);
      expect(storage).not.toHaveBeenCalled();
      expect(history).not.toHaveBeenCalled();
    } finally { storage.mockRestore(); history.mockRestore(); }
  });
  it('cancels pending work on unmount and starts a new mount clean', () => {
    const first = renderHook(useOwnerStaffDirectoryTeamQuery);
    act(() => first.result.current.setSearch('fixture-private'));
    first.unmount();
    expect(vi.getTimerCount()).toBe(0);
    const second = renderHook(useOwnerStaffDirectoryTeamQuery);
    expect(second.result.current.search).toBe('');
    expect(second.result.current.debouncedSearch).toBe('');
    expect(second.result.current.page).toBe(1);
  });
});
