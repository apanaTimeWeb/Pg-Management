import ManagerFinanceFeesMain from '@/app/frontend_manager/manager_finance/finance_fees/components/ManagerFinanceFeesMain';
export default async function ManagerFinanceFeesPage({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { view } = await searchParams;
  return <ManagerFinanceFeesMain initialFilter={view === 'pending' || view === 'overdue' ? view : view === 'history' ? 'paid' : 'all'} />;
}
