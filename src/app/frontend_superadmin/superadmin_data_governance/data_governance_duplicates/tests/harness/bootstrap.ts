import {createElement} from 'react';
import {createRoot} from 'react-dom/client';
import {SuperadminDataGovernanceDuplicatesHarness} from '@/app/frontend_superadmin/superadmin_data_governance/data_governance_duplicates/tests/harness/SuperadminDataGovernanceDuplicatesHarness';
export function mountSuperadminDataGovernanceDuplicatesHarness(container:HTMLElement){const root=createRoot(container);root.render(createElement(SuperadminDataGovernanceDuplicatesHarness));return()=>root.unmount();}
