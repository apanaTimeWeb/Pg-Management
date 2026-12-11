export type DocStatus = 'Verified' | 'Pending' | 'Missing' | 'Correction Requested';

export interface StudentDoc {
  type: string;
  name: string;
  status: DocStatus;
  date?: string;
  note?: string;
}

export interface StudentWithDocs {
  id: string;
  name: string;
  room: string;
  status: string;
  docsCount: string;
}

