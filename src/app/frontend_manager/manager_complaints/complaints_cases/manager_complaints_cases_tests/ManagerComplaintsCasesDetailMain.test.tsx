import { render, screen, fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ManagerComplaintsCasesDetailMain from '../manager_complaints_cases_components/ManagerComplaintsCasesDetailMain';

const mock = vi.hoisted(() => ({ session: null as { id: string } | null, property: '', loading: true, list: vi.fn(), assign: vi.fn() }));
vi.mock('next/navigation', () => ({ useParams: () => ({ id: 'c1' }), useRouter: () => ({}) }));
vi.mock('@/app/frontend_manager/manager_components/manager_hooks/useManagerSession', () => ({ useManagerSession: () => mock.session }));
vi.mock('@/app/frontend_manager/manager_components/ManagerPropertyContext', () => ({ useManagerPropertyContext: () => ({ selectedPropertyId: mock.property, loading: mock.loading }) }));
vi.mock('@/app/frontend_manager/manager_lib/manager_api/ManagerApi', () => ({ api: { managerOperations: { listComplaints: mock.list, assignComplaint: mock.assign } } }));
const row = {id:'c1',title:'Water leak',description:'Repair needed',studentId:'s1',roomNumber:'101',status:'New',createdAt:'2026-01-01T00:00:00Z',updatedAt:'2026-01-01T00:00:00Z'};
beforeEach(() => { mock.session=null; mock.property=''; mock.loading=true; mock.list.mockReset(); mock.assign.mockReset(); mock.list.mockImplementation((p: string) => p==='p1' ? [row] : []); });
describe('complaint detail context lifecycle', () => {
 it('loads when session and selected property arrive after mount', () => { const v=render(<ManagerComplaintsCasesDetailMain />); expect(screen.getByText('Loading...')).toBeTruthy(); expect(mock.list).not.toHaveBeenCalled(); mock.session={id:'m1'}; mock.property='p1'; mock.loading=false; v.rerender(<ManagerComplaintsCasesDetailMain />); expect(screen.getByText('Water leak')).toBeTruthy(); expect(mock.list).toHaveBeenCalledWith('p1'); });
 it('clears the prior detail and note when property changes', () => {mock.session={id:'m1'};mock.property='p1';mock.loading=false;const v=render(<ManagerComplaintsCasesDetailMain />);fireEvent.change(screen.getByPlaceholderText('Add internal note...'),{target:{value:'draft'}});mock.property='p2';v.rerender(<ManagerComplaintsCasesDetailMain />);expect(screen.queryByText('Water leak')).toBeNull();expect(screen.getByText('Complaint not found.')).toBeTruthy();mock.property='p1';v.rerender(<ManagerComplaintsCasesDetailMain />);expect(screen.getByPlaceholderText('Add internal note...')).toHaveProperty('value', '');});
});
