/** Original count-based lowercase paid ratio; not revenue or BI metric normalization. Separate from BI UI calculations; no storage reads. */
export function OwnerReportsBusinessIntelligenceLegacyCollectionEfficiency(invoices: { status?: unknown }[]) {
    const paidInvoices = invoices.filter(i => i.status === 'paid').length;
    const collectionEfficiency = invoices.length > 0 ? Math.round((paidInvoices / invoices.length) * 100) : 0;
    return collectionEfficiency;
}
