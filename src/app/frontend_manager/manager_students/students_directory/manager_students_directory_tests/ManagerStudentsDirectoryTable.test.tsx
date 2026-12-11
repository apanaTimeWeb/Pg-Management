import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ManagerStudentsDirectoryTable } from '../manager_students_directory_components/ManagerStudentsDirectoryTable';
import type { ManagerStudentData } from '../manager_students_directory_types/ManagerStudentsDirectoryTypes';
const row: ManagerStudentData={profile:{id:'p1',userId:'u1',propertyId:'prop',duesAmount:1200,pgScore:90},user:{id:'u1',name:'Test student'}};
describe('directory keyboard and pointer actions',()=>{
 it('activates the visible native profile button exactly once',()=>{const open=vi.fn();render(<ManagerStudentsDirectoryTable students={[row]} onRowClick={open}/>);const button=screen.getByRole('button',{name:/View Profile/});expect(button.className).toContain('opacity-100');fireEvent.click(button);expect(open).toHaveBeenCalledTimes(1);expect(open).toHaveBeenCalledWith(row);});
 it('keeps row activation keyboard equivalent without double-firing nested controls',()=>{const open=vi.fn();render(<ManagerStudentsDirectoryTable students={[row]} onRowClick={open}/>);const tr=screen.getAllByRole('row')[1]!;expect(tr.tabIndex).toBe(0);fireEvent.keyDown(tr,{key:'Enter'});expect(open).toHaveBeenCalledTimes(1);fireEvent.keyDown(tr,{key:' '});expect(open).toHaveBeenCalledTimes(2);fireEvent.keyDown(screen.getByRole('button',{name:/View Profile/}),{key:'Enter'});expect(open).toHaveBeenCalledTimes(2);});
});
