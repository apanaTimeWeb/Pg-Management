import type { LucideIcon } from 'lucide-react';
// [TYPES] ManagerCheckin
// Defines multi-step wizard form shape.
export interface ManagerCheckinPersonal {
  name: string;
  email: string;
  phone: string;
  gender: string;
  college: string;
  dob: string;
}
export interface ManagerCheckinDocuments {
  files: { name: string }[];
  aadharNumber: string;
  panNumber: string;
}
export interface ManagerCheckinParent {
  name: string;
  phone: string;
  email: string;
}
export interface ManagerCheckinRoom {
  bedId: string;
  roomId: string;
}
export interface ManagerCheckinCompatibility {
  sleepSchedule: string;
  studyHabits: string;
}
export interface ManagerCheckinDeposit {
  type: string;
  rentAmount: string;
  loanPartner: string;
  stayDuration: string;
}
export interface ManagerCheckinAgreement {
  accepted: boolean;
}
export interface ManagerCheckinCredentials {
  password: string;
}
export interface ManagerCheckinFormData {
  enquiryId: string;
  personal: ManagerCheckinPersonal;
  documents: ManagerCheckinDocuments;
  parent: ManagerCheckinParent;
  room: ManagerCheckinRoom;
  compatibility: ManagerCheckinCompatibility;
  deposit: ManagerCheckinDeposit;
  agreement: ManagerCheckinAgreement;
  credentials: ManagerCheckinCredentials;
}
export interface ManagerCheckinStep {
  id: number;
  title: string;
  icon: LucideIcon;
}

export interface ManagerCheckinVacantBed {
  id: string;
  roomId: string;
  roomNumber?: string | number;
  code?: string;
}
export interface ManagerCheckinEnquiry {
  id: string;
  propertyId: string;
  name: string;
  phone: string;
  email?: string;
  budget?: number;
}
