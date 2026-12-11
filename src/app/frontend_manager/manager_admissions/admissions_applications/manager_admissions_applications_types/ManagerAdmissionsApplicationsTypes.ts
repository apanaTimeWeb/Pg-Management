export type AdmissionStage = 'Enquiry' | 'Application' | 'Verification' | 'Approved' | 'Waiting List' | 'Rejected';

export interface AdmissionCandidate {
  id: string;
  name: string;
  mobile: string;
  email: string;
  date: string;
  preferredRoomType: string;
  stage: AdmissionStage;
  documentsStatus: 'Pending' | 'Uploaded' | 'Verified';
  assignedRoom?: string;
  assignedBed?: string;
  ownerApprovalRequired?: boolean;
}

