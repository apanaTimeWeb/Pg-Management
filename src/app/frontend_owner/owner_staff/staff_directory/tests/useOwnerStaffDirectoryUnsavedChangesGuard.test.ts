import { renderHook, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useOwnerStaffDirectoryUnsavedChangesGuard } from '@/app/frontend_owner/owner_staff/staff_directory/hooks/useOwnerStaffDirectoryUnsavedChangesGuard';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function linkClick(modifiers: MouseEventInit = {}) {
  const anchor = document.createElement('a');
  anchor.href = new URL('/fixture-other-page', window.location.href).href;
  // Prevent jsdom from attempting navigation after the capture listener has run.
  anchor.addEventListener('click', event => event.preventDefault());
  document.body.append(anchor);
  anchor.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...modifiers }));
  anchor.remove();
}

describe('Staff unsaved changes guard', () => {
  it('prevents browser exit only when dirty and removes listeners on reset', () => {
    const { rerender } = renderHook(({ dirty }) => useOwnerStaffDirectoryUnsavedChangesGuard(dirty), { initialProps: { dirty: false } });
    const fire = () => {
      const event = new Event('beforeunload', { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    };
    expect(fire()).toBe(false);
    rerender({ dirty: true });
    expect(fire()).toBe(true);
    rerender({ dirty: false });
    expect(fire()).toBe(false);
  });
  it('prompts for ordinary same-origin navigation but ignores modified clicks', () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const { unmount } = renderHook(() => useOwnerStaffDirectoryUnsavedChangesGuard(true));
    linkClick();
    expect(confirm).toHaveBeenCalledTimes(1);
    linkClick({ ctrlKey: true });
    expect(confirm).toHaveBeenCalledTimes(1);
    unmount();
    linkClick();
    expect(confirm).toHaveBeenCalledTimes(1);
  });
});
