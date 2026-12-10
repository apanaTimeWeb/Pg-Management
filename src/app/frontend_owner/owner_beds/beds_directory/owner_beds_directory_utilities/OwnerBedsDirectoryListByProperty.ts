/** Original direct property/deletion predicate; no room join or sorting. */
export function OwnerBedsDirectoryListByProperty<RecordType extends { propertyId: string; isDeleted?: boolean }>(OwnerBeds: RecordType[], propertyId: string): RecordType[] {
    return OwnerBeds.filter(b => b.propertyId === propertyId && !b.isDeleted);
}
