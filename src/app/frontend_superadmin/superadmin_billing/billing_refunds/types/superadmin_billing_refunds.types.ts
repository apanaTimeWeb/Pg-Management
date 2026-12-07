// Source-derived presentation record; not a server DTO.
export interface SuperadminBillingRefundsRecord {
  readonly id: string;
  readonly invoiceId: string;
  readonly pg: string;
  readonly amount: string;
  readonly requestDate: string;
  readonly reason: string;
  readonly status: string;
}
