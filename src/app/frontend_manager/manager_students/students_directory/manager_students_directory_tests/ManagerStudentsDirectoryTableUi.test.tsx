import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ManagerStudentsDirectoryTable } from '../manager_students_directory_components/ManagerStudentsDirectoryTable';
import type { ManagerStudentData } from '../manager_students_directory_types/ManagerStudentsDirectoryTypes';
const student: ManagerStudentData = {user:{id:'u',name:'Test student'},profile:{id:'s',userId:'u',propertyId:'p',duesAmount:0,pgScore:85}};
describe('directory presentation',()=>{
 it('keeps profile action visible on touch and keyboard focus and preserves row callback',()=>{const onRowClick=vi.fn();render(<ManagerStudentsDirectoryTable students={[student]} onRowClick={onRowClick}/>);const button=screen.getByRole('button',{name:'View Profile'});expect(button.className.split(/\s+/)).toEqual(expect.arrayContaining(['opacity-100','lg:opacity-0','lg:group-focus-within:opacity-100']));fireEvent.click(button);expect(onRowClick).toHaveBeenCalledWith(student);});
 it('preserves empty state',()=>{render(<ManagerStudentsDirectoryTable students={[]}/>);expect(screen.getByText('No students found.')).toBeTruthy();});
});
