export type SuperadminPropertiesPortfolioView='all'|'pending'|'suspended'|'archived'|'add';
export interface SuperadminPropertiesPortfolioRecord {id:string;name:string;owner:string;mobile:string;email:string;city:string;totalBeds:number;occupiedBeds:number;status:'Active'|'Pending'|'Suspended'|'Expired'|'Archived';plan:string;type:string;created:string;suspendReason?:string;}
