import OwnerAccountingTransactionsMain from '@/app/frontend_owner/owner_accounting/accounting_transactions/components/OwnerAccountingTransactionsMain';

export default async function Page({ searchParams }: { searchParams: Promise<{ view?: string | string[] }> }) {
  const { view } = await searchParams;
  const selectedView = view === 'expenses' || view === 'reports' ? view : 'income';
  return <OwnerAccountingTransactionsMain key={selectedView} view={selectedView} />;
}
