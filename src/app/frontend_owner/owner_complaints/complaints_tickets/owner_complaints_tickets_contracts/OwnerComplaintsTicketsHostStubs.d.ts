/** Sample views have no external business host bindings. React, Next, Lucide and host theme are still required. */
export type OwnerComplaintsTicketsSampleHostContracts = Record<string, never>;
// This is an explicit empty business port, not an independently executable runtime or MSW contract.

/** Existing Oversight host dependencies, not independent runtime implementations. */
export interface OwnerComplaintsTicketsOversightHostContracts {
  useOwnerPropertyContext(): { selectedPropertyId: string };
  getSession(): unknown;
}
// The relocated hook still calls the real host modules and reads/writes the existing
// browser store; this interface neither supplies host implementations nor claims isolation.
