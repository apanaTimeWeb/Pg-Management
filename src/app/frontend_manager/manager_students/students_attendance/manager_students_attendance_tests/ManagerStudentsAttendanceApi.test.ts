import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { STORAGE_KEYS } from '@/lib/storage/keys';
import { listStudentAttendanceToday, markStudentAttendance } from '../manager_students_attendance_api/ManagerStudentsAttendanceApi';

const storage = vi.hoisted(() => ({ getAll: vi.fn(), getById: vi.fn(), insert: vi.fn(), update: vi.fn() }));
vi.mock('@/lib/storage/db', () => ({ db: storage }));
vi.mock('@/lib/utils/id', () => ({ createId: (prefix: string) => prefix + '-test' }));
const timestamp = '2026-01-02T03:04:05.000Z';
beforeEach(() => { vi.resetAllMocks(); vi.useFakeTimers(); vi.setSystemTime(new Date(timestamp)); storage.getAll.mockReturnValue([]); });
afterEach(() => vi.useRealTimers());
describe('stored attendance contract', () => {
  it('filters property, UTC date and deletion', () => { const row = { id: 'a', propertyId: 'p', date: '2026-01-02' }; storage.getAll.mockReturnValue([row, {...row,id:'b',propertyId:'q'}, {...row,id:'c',date:'2026-01-01'}, {...row,id:'d',isDeleted:true}]); expect(listStudentAttendanceToday('p')).toEqual([row]); expect(storage.getAll).toHaveBeenCalledWith('spg_student_attendance'); });
  it('inserts original attendance fields', () => { markStudentAttendance('s','p','Present','m'); expect(storage.insert).toHaveBeenCalledWith('spg_student_attendance',{id:'att-test',studentId:'s',propertyId:'p',date:'2026-01-02',status:'Present',createdAt:timestamp,updatedAt:timestamp,createdBy:'m',updatedBy:'m',isDeleted:false}); });
  it('retains the existing student/day update semantics', () => { storage.getAll.mockReturnValue([{id:'old',studentId:'s',propertyId:'q',date:'2026-01-02'}]); markStudentAttendance('s','p','Absent','m'); expect(storage.update).toHaveBeenCalledWith('spg_student_attendance','old',{status:'Absent',updatedBy:'m',updatedAt:timestamp}); expect(storage.insert).not.toHaveBeenCalled(); });
});
