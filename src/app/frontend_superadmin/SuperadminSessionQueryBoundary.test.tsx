import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useEffect } from 'react';
import { QueryClient, QueryClientProvider, useQueryClient } from '@tanstack/react-query';
import { SuperadminSessionQueryBoundary } from '@/app/frontend_superadmin/SuperadminSessionQueryBoundary';

function Probe({ capture }: { capture: (client: QueryClient) => void }) {
  const client = useQueryClient();
  useEffect(() => { capture(client); }, [client, capture]);
  return <p>Role workspace</p>;
}

describe('Superadmin role cache lifetime', () => {
  it('keeps the role cache separate from the root and discards it on identity change', () => {
    const root = new QueryClient();
    root.setQueryData(['preview'], 'root value');
    const clients: QueryClient[] = [];
    const capture = (client: QueryClient) => { clients.push(client); };
    const view = (scope: string) => <QueryClientProvider client={root}><SuperadminSessionQueryBoundary scope={scope}><Probe capture={capture}/></SuperadminSessionQueryBoundary></QueryClientProvider>;
    const { rerender, unmount } = render(view('first'));
    const first = clients[clients.length - 1];
    expect(first).not.toBe(root);
    expect(first?.getQueryData(['preview'])).toBeUndefined();
    first?.setQueryData(['preview'], 'first identity');
    rerender(view('first'));
    expect(clients[clients.length - 1]).toBe(first);
    rerender(view('second'));
    const second = clients[clients.length - 1];
    expect(second).not.toBe(first);
    expect(second?.getQueryData(['preview'])).toBeUndefined();
    expect(first?.getQueryData(['preview'])).toBeUndefined();
    expect(root.getQueryData(['preview'])).toBe('root value');
    expect(screen.getByText('Role workspace')).toBeTruthy();
    second?.setQueryData(['preview'], 'second identity');
    unmount();
    expect(second?.getQueryData(['preview'])).toBeUndefined();
    root.clear();
  });
});
