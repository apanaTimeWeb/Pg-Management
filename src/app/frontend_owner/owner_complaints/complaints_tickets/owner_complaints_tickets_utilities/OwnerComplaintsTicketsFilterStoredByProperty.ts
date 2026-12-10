/** Original legacy service filter only; unlike Oversight and Log, it does not exclude deleted records. */
export function OwnerComplaintsTicketsFilterStoredByProperty(records: any[], propertyId: string) {
  return records.filter((c: any) => c.propertyId === propertyId);
}
