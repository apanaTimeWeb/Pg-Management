'use client';
/** Isolated test composition, no production route or auth/session dependency. */
import { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_SCOPE, ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_IDS } from '../../mocks/fixtures/admin_accommodation_properties.fixtures';
import { ADMIN_ACCOMMODATION_PROPERTIES_SCENARIOS } from '../../mocks/scenarios/admin_accommodation_properties.scenarios';
import type { AdminAccommodationPropertiesScenario } from '../../mocks/scenarios/admin_accommodation_properties.scenarios';
import { AdminAccommodationPropertiesMockError } from '../../mocks/handlers/admin_accommodation_properties.handlers';
import type { AdminAccommodationPropertiesRequest } from '../../types/admin_accommodation_properties.types';
import { AdminAccommodationPropertiesDirectoryContent } from '../../components/AdminAccommodationPropertiesMain';
import { AdminAccommodationPropertiesDetailsContent } from '../../components/AdminAccommodationPropertiesDetailsMain';
import { AdminAccommodationPropertiesInformationView } from '../../components/AdminAccommodationPropertiesInformationView';
import { AdminAccommodationPropertiesPricingRulesView } from '../../components/AdminAccommodationPropertiesPricingRulesView';
import { AdminAccommodationPropertiesEmptyState } from '../../components/AdminAccommodationPropertiesEmptyState';
import type { AdminAccommodationPropertiesLanguage, AdminAccommodationPropertiesState } from '../../components/AdminAccommodationPropertiesEmptyState';
import type { PropertiesHarnessTransport } from './bootstrap';

type View = 'directory'|'detail'|'information'|'pricing';
const VIEWS: readonly View[] = ['directory','detail','information','pricing'];
const SCENARIOS = Object.keys(ADMIN_ACCOMMODATION_PROPERTIES_SCENARIOS) as AdminAccommodationPropertiesScenario[];
export function propertiesHarnessErrorState(error: unknown): AdminAccommodationPropertiesState {
  if (error instanceof AdminAccommodationPropertiesMockError) {
    if (error.statusCode===401) return 'unauthorized';
    if (error.statusCode===403) return 'forbidden';
    if (error.statusCode===504) return 'timeout';
  }
  return 'error';
}
function ReadView({transport,request,scenario,view,language}:{transport:PropertiesHarnessTransport;request:AdminAccommodationPropertiesRequest;scenario:AdminAccommodationPropertiesScenario;view:View;language:AdminAccommodationPropertiesLanguage}) {
  const query=useQuery(transport.options(request,scenario));
  const retry=()=>{void query.refetch();};
  if(query.isPending||query.isFetching) return <AdminAccommodationPropertiesEmptyState state="loading" language={language}/>;
  if(query.isError) return <AdminAccommodationPropertiesEmptyState state={propertiesHarnessErrorState(query.error)} language={language} onRetry={retry}/>;
  if(!query.data) return <AdminAccommodationPropertiesEmptyState state="error" language={language} onRetry={retry}/>;
  const snapshot=query.data;
  if(view==='directory')return <AdminAccommodationPropertiesDirectoryContent request={request} snapshot={snapshot} language={language} onRetry={retry}/>;
  if(view==='detail')return <AdminAccommodationPropertiesDetailsContent request={request} snapshot={snapshot} language={language}/>;
  if(view==='information')return <AdminAccommodationPropertiesInformationView request={request} snapshot={snapshot} language={language}/>;
  return <AdminAccommodationPropertiesPricingRulesView request={request} snapshot={snapshot} language={language}/>;
}
export function AdminAccommodationPropertiesHarness({transport,enableBrowserTheme=false}:{transport:PropertiesHarnessTransport;enableBrowserTheme?:boolean}) {
  const [client]=useState(()=>new QueryClient({defaultOptions:{queries:{retry:false,staleTime:0,gcTime:0,refetchOnWindowFocus:false,refetchOnReconnect:false}}}));
  const [scenario,setScenario]=useState<AdminAccommodationPropertiesScenario>('ACTIVE_RECORDS');
  const [view,setView]=useState<View>('directory');
  const [propertyId,setPropertyId]=useState<string>(ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_IDS[0]);
  const [language,setLanguage]=useState<AdminAccommodationPropertiesLanguage>('en');
  const [theme,setTheme]=useState<'light'|'dark'>('light');
  const request:AdminAccommodationPropertiesRequest=view==='directory'?{kind:'list',scope:ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_SCOPE}:{kind:'detail',scope:ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_SCOPE,propertyId};
  const key=JSON.stringify([scenario,view,propertyId,language]);
  const content=<QueryClientProvider client={client}>
    <main className="min-w-0 space-y-4 bg-page p-3 text-primary-text sm:p-4">
      <h1 className="text-lg font-semibold">Accommodation Properties test harness</h1>
      <p className="text-sm text-secondary">Fixture controls reset unsaved local drafts when changed. No real session or write operation.</p>
      <div className="flex flex-wrap gap-3">
        <label className="flex min-w-0 flex-col">Scenario<select value={scenario} onChange={e=>{const v=SCENARIOS.find(s=>s===e.target.value);if(v)setScenario(v);}} className="max-w-full rounded border border-border bg-input p-2">{SCENARIOS.map(s=><option key={s}>{s}</option>)}</select></label>
        <label className="flex flex-col">View<select value={view} onChange={e=>{const v=VIEWS.find(s=>s===e.target.value);if(v)setView(v);}} className="rounded border border-border bg-input p-2">{VIEWS.map(v=><option key={v}>{v}</option>)}</select></label>
        <label className="flex flex-col">Fixture property<select value={propertyId} disabled={view==='directory'} onChange={e=>{const v=ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_IDS.find(s=>s===e.target.value);if(v)setPropertyId(v);}} className="max-w-full rounded border border-border bg-input p-2">{ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_IDS.map(v=><option key={v}>{v}</option>)}</select></label>
        <label className="flex flex-col">Language<select value={language} onChange={e=>{if(e.target.value==='en'||e.target.value==='hi')setLanguage(e.target.value);}} className="rounded border border-border bg-input p-2"><option>en</option><option>hi</option></select></label>
        {enableBrowserTheme&&<label className="flex flex-col">Theme<select value={theme} onChange={e=>{if(e.target.value==='light'||e.target.value==='dark')setTheme(e.target.value);}} className="rounded border border-border bg-input p-2"><option>light</option><option>dark</option></select></label>}
      </div>
      <ReadView key={key} transport={transport} request={request} scenario={scenario} view={view} language={language}/>
    </main>
  </QueryClientProvider>;
  return enableBrowserTheme?<ThemeProvider attribute="class" forcedTheme={theme} defaultTheme="light" enableSystem={false} storageKey="properties-test-theme">{content}</ThemeProvider>:content;
}
