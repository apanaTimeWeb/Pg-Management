import type { OwnerDashboardOverviewRevenueCalculation, OwnerDashboardOverviewExpenseCalculation, OwnerDashboardOverviewFinancialSummaryCalculation } from '@/app/frontend_owner/owner_dashboard/dashboard_overview/owner_dashboard_overview_types/OwnerDashboardOverviewAggregationTypes';

// Existing synchronous browser-storage metric expressions; no storage reads in these helpers.
export function calculateOwnerDashboardOverviewRevenue(invoices: any[]): OwnerDashboardOverviewRevenueCalculation {
    // Revenue calculations
    let thisMonthCollection = 0;
    let pendingRent = 0;
    const currentMonth = new Date().toISOString().slice(0,7);
    
    invoices.forEach(i => {
      // Get month from either 'month' field or 'dueDate'
      const invoiceMonth = i.month || (i.dueDate ? i.dueDate.slice(0,7) : '');
      const amt = Number(i.amount) || 0;
      
      if (invoiceMonth === currentMonth) {
        if (i.status === 'Paid') {
          thisMonthCollection += amt;
        } else {
          pendingRent += amt;
        }
      }
    });

    return { thisMonthCollection, pendingRent, currentMonth };
}

export function calculateOwnerDashboardOverviewExpenses(expenses: any[], currentMonth: string): OwnerDashboardOverviewExpenseCalculation {
    let totalExpenses = 0;
    
    // Always include standard categories so they appear in the UI
    const categoryTotals: Record<string, number> = {
      staff_salary: 0,
      maintenance: 0,
      groceries: 0,
      electricity: 0,
      water: 0
    };
    
    expenses.forEach(e => {
      if (e.date?.startsWith(currentMonth) || e.createdAt?.startsWith(currentMonth)) {
        const amt = Number(e.amount) || 0;
        totalExpenses += amt;
        categoryTotals[e.category] = (categoryTotals[e.category] || 0) + amt;
      }
    });
    
    // Filter out 'other' if it's 0, but keep standard ones
    const expenseBreakdown = Object.entries(categoryTotals)
      .filter(([cat, amt]) => amt > 0 || ['staff_salary', 'maintenance', 'groceries'].includes(cat))
      .map(([cat, amt]) => ({
        category: cat,
        amount: amt
      }));

    return { totalExpenses, expenseBreakdown };
}

/** Original net profit and annual projection, at the same execution point. */
export function calculateOwnerDashboardOverviewFinancialSummary(thisMonthCollection: number, totalExpenses: number): OwnerDashboardOverviewFinancialSummaryCalculation {
    const netProfit = thisMonthCollection - totalExpenses;

    // Yearly projection
    const yearlyRevenue = thisMonthCollection * 12;
    return { netProfit, yearlyRevenue };
}
