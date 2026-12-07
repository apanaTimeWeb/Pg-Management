export type SuperadminUsersDirectoryView='all'|'students'|'managers'|'cooks'|'pending'|'suspended';
export interface SuperadminUsersDirectoryRecord {id:string;name:string;role:'Student'|'Manager'|'Cook';pg:string;mobile:string;email:string;status:'Active'|'Suspended'|'Pending';created:string;lastLogin:string;details:{room?:string;admission?:string;account?:string};}
