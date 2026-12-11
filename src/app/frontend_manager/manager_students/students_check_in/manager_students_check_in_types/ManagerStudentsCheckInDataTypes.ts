export type CheckinData = {
  propertyId: string;
  managerId?: string;
  personal: { name: string; phone: string; email: string };
  parent: { name: string; phone: string; email?: string };
  credentials: { password?: string };
  room: { roomId: string; bedId: string };
  deposit: { stayDuration?: number; rentAmount?: string; type?: string; loanPartner?: string };
  agreement: { accepted: boolean };
  documents?: { aadharNumber?: string; panNumber?: string; files?: { name: string }[] };
  enquiryId?: string;
};
