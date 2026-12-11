export type TabType = 'checkin' | 'checkout';
export type ProcessStep = 1 | 2 | 3 | 4 | 5;

export interface StudentData {
  id: string;
  name: string;
  room: string;
  bed: string;
  status: string;
}

