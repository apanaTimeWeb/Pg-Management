import {createElement} from 'react';
import {createRoot} from 'react-dom/client';
import {SuperadminBillingRefundsHarness} from '@/app/frontend_superadmin/superadmin_billing/billing_refunds/tests/harness/SuperadminBillingRefundsHarness';
export function mountSuperadminBillingRefundsHarness(container:HTMLElement){const root=createRoot(container);root.render(createElement(SuperadminBillingRefundsHarness));return()=>root.unmount();}
