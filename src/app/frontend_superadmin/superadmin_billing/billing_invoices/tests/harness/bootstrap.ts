import {createElement} from 'react';
import {createRoot} from 'react-dom/client';
import {SuperadminBillingInvoicesHarness} from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/tests/harness/SuperadminBillingInvoicesHarness';
export function mountSuperadminBillingInvoicesHarness(container:HTMLElement){const root=createRoot(container);root.render(createElement(SuperadminBillingInvoicesHarness));return()=>root.unmount();}
