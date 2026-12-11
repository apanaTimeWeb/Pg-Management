// @ts-nocheck
// RESPONSIBILITY: Renders the ManagerGateLogsRegisterMain component.
'use client';
import { Pagination } from '@/components/ui/Pagination';
import { useManagerGateLogsRegister } from '@/app/frontend_manager/manager_gate_logs/gate_logs_register/manager_gate_logs_register_hooks/useManagerGateLogsRegister';
import { ManagerGateLogsRegisterTable } from '@/app/frontend_manager/manager_gate_logs/gate_logs_register/manager_gate_logs_register_components/ManagerGateLogsRegisterTable';
import { ManagerGateLogsRegisterForm } from '@/app/frontend_manager/manager_gate_logs/gate_logs_register/manager_gate_logs_register_components/ManagerGateLogsRegisterForm';
export function ManagerGateLogsRegisterMain() {
  const {
    loading,
    currentPage,
    setCurrentPage,
    totalPages,
    paginatedData,
    handleAdd,
    selectedPropertyId,
    ctxLoading
  } = useManagerGateLogsRegister();
  if (ctxLoading || loading) return <div className="p-6 text-secondary">Loading...</div>;
  if (!selectedPropertyId) return <div className="p-6 text-center text-secondary">Property Required</div>;
  return (
    <div className="space-y-6 pb-20 flex flex-col lg:flex-row gap-6">
      <div className="flex-1 space-y-6">
        <div>
          <h1 className="text-[24px] font-bold text-primary">Gate Logs</h1>
          <p className="text-sm text-secondary">Monitor student entries and exits.</p>
        </div>
        <ManagerGateLogsRegisterTable paginatedData={paginatedData} />
        {totalPages > 1 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        )}
      </div>
      <div className="w-full lg:w-80 shrink-0">
        <ManagerGateLogsRegisterForm handleAdd={handleAdd} />
      </div>
    </div>
  );
}