/** Original room/deletion predicate followed by locale-sensitive code ordering. */
export function OwnerBedsDirectoryListByRoom<RecordType extends { roomId: string; isDeleted?: boolean; code: string }>(OwnerBeds: RecordType[], roomId: string): RecordType[] {
    return OwnerBeds.filter(b => b.roomId === roomId && !b.isDeleted).sort((a, b) => (a.code || '').localeCompare(b.code || ''));
}
