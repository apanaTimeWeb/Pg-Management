/** Original owner-scoped property directory selection; retain record order and references. */
export function OwnerPropertiesDirectoryFilterByOwner<RecordType extends { ownerId: string; isDeleted?: boolean }>(props: RecordType[], ownerId: string): RecordType[] {
  return props.filter(p => p.ownerId === ownerId && !p.isDeleted);
}
