import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ManagerStudentsLeavesMain from '../manager_students_leaves_components/ManagerStudentsLeavesMain';
import type { LeaveRequest } from '../manager_students_leaves_types/ManagerStudentsLeavesTypes';
const mock=vi.hoisted(()=>({leaves:[] as LeaveRequest[],update:vi.fn()}));
vi.mock('@/app/frontend_manager/manager_components/ManagerPropertyContext',()=>({useManagerPropertyContext:()=>({selectedPropertyId:'p1',loading:false})}));
vi.mock('../manager_students_leaves_hooks/useManagerStudentsLeaves',()=>({useManagerStudentsLeaves:()=>({leaves:mock.leaves,loading:false,updateLeaveStatus:mock.update})}));
const row: LeaveRequest={id:'l1',student:'Test student',room:'101',leaveType:'Day',startDate:'2026-01-01',endDate:'2026-01-01',reason:'Visit',destination:'Home',contact:'Test contact',expectedReturn:'18:00',status:'Pending'};
beforeEach(()=>{mock.leaves=[];mock.update.mockReset();});
describe('leave selection',()=>{
 it('renders a nonempty list when initial selection is null',()=>{mock.leaves=[row];render(<ManagerStudentsLeavesMain />);expect(screen.getAllByText('Test student').length).toBeGreaterThan(0);expect(screen.getByText('Request ID: l1')).toBeTruthy();});
 it('keeps empty-state rendering safe',()=>{render(<ManagerStudentsLeavesMain />);expect(screen.getByText('No leave requests found.')).toBeTruthy();expect(screen.getByText('Select a leave request to view details')).toBeTruthy();});
});
