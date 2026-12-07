// Source-derived presentation record; not a server DTO.
export interface SuperadminBillingInvoicesRecord {
  readonly id: string;
  readonly pg: string;
  readonly plan: string;
  readonly amount: string;
  readonly tax: string;
  readonly discount: string;
  readonly total: string;
  readonly date: string;
  readonly status: string;
}
