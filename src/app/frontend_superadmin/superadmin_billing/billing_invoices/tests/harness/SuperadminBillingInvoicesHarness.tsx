'use client';
import {useState} from 'react';
import {SuperadminBillingInvoicesScreen} from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/components/SuperadminBillingInvoicesScreen';
import {SuperadminBillingInvoicesFixture} from '@/app/frontend_superadmin/superadmin_billing/billing_invoices/mocks/fixtures/SuperadminBillingInvoicesFixture';
export function SuperadminBillingInvoicesHarness(){const [scenario,setScenario]=useState<'ACTIVE_RECORDS'|'EMPTY_DATA'>('ACTIVE_RECORDS');return <section><label>Preview scenario<select aria-label="Preview scenario" value={scenario} onChange={event=>setScenario(event.target.value==='EMPTY_DATA'?'EMPTY_DATA':'ACTIVE_RECORDS')}><option value="ACTIVE_RECORDS">ACTIVE_RECORDS</option><option value="EMPTY_DATA">EMPTY_DATA</option></select></label><SuperadminBillingInvoicesScreen key={scenario} records={scenario==='ACTIVE_RECORDS'?SuperadminBillingInvoicesFixture:[]}/></section>;}
