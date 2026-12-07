export type SuperadminMasterDataCatalogStatus='Active'|'Inactive';
export interface SuperadminMasterDataCatalogDraft {name:string;code:string;status:SuperadminMasterDataCatalogStatus;}
export interface SuperadminMasterDataCatalogRecord extends SuperadminMasterDataCatalogDraft {id:number;}
export type SuperadminMasterDataCatalogRecords=Record<string,SuperadminMasterDataCatalogRecord[]>;
