import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { setupServer } from 'msw/node';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AdminAccommodationPropertiesHarness } from './harness/AdminAccommodationPropertiesHarness';
import { createPropertiesHarnessTransport } from './harness/bootstrap';
import type { PropertiesHarnessTransport } from './harness/bootstrap';
import { ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_SCOPE as scope, ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_IDS as ids, createAdminAccommodationPropertiesFixture } from '../mocks/fixtures/admin_accommodation_properties.fixtures';
import { adminAccommodationPropertiesMockQueryOptions, createAdminAccommodationPropertiesHandlers } from '../mocks/handlers/admin_accommodation_properties.handlers';
import { AdminAccommodationPropertiesDirectoryContent, AdminAccommodationPropertiesMain } from '../components/AdminAccommodationPropertiesMain';
import { AdminAccommodationPropertiesCreateContent, createAdminAccommodationPropertiesDraft } from '../components/AdminAccommodationPropertiesCreateMain';
import { AdminAccommodationPropertiesInformationView } from '../components/AdminAccommodationPropertiesInformationView';
import { AdminAccommodationPropertiesPricingRulesView } from '../components/AdminAccommodationPropertiesPricingRulesView';
import { ADMIN_ACCOMMODATION_PROPERTIES_QUERY_KEYS as keys } from '../api/admin_accommodation_properties.query_keys';
import { getAdminAccommodationProperties, mutateAdminAccommodationProperties, estimateAdminAccommodationPropertiesProvisioning } from '../api/admin_accommodation_properties.api';
import type { AdminAccommodationPropertiesMutation, AdminAccommodationPropertiesRequest } from '../types/admin_accommodation_properties.types';
import { adminAccommodationPropertiesPricingDraftSchema } from '../schemas/admin_accommodation_properties.schemas';
import en from '../locales/admin_accommodation_properties_en.json';
import hi from '../locales/admin_accommodation_properties_hi.json';

const list:AdminAccommodationPropertiesRequest={kind:'list',scope};
const detail:AdminAccommodationPropertiesRequest={kind:'detail',scope,propertyId:ids[0]};
const server=setupServer();
let transport:PropertiesHarnessTransport;
beforeAll(()=>server.listen({onUnhandledRequest:'error'}));
beforeEach(()=>{transport=createPropertiesHarnessTransport(server,(...args)=>globalThis.fetch(...args));});
afterEach(async()=>{cleanup();await transport.close();});
afterAll(()=>server.close());
const click=(name:string)=>fireEvent.click(screen.getByRole('button',{name,exact:true}));
const change=(name:string,value:string)=>fireEvent.change(screen.getByLabelText(name,{exact:true}),{target:{value}});
const signal=()=>new AbortController().signal;

describe('isolated Accommodation Properties',()=>{
  it('loads both source-backed cards and historical quota via real MSW',async()=>{
    render(<AdminAccommodationPropertiesHarness transport={transport}/>);
    const a=await screen.findByRole('heading',{name:'Sunrise PG'});
    expect(screen.getByRole('heading',{name:'Moonlight PG'})).toBeTruthy();
    expect(screen.getByText('Properties used / limit: 2 / 5')).toBeTruthy();
    expect(screen.getByText('Beds used / limit: 15 / 500')).toBeTruthy();
    const card=a.closest('article');if(!card)throw new Error('Card missing');
    expect(within(card).getByRole('progressbar').getAttribute('aria-valuenow')).toBe('70');
    expect((within(card).getByRole('button',{name:en.detail}) as HTMLButtonElement).disabled).toBe(true);
  });
  it('isolates list and both detail identities even when requested concurrently',async()=>{
    const b:AdminAccommodationPropertiesRequest={kind:'detail',scope,propertyId:ids[1]};
    const result=await Promise.all([list,detail,b].map(r=>transport.options(r,'ACTIVE_RECORDS').queryFn({signal:signal()})));
    expect(result.map(r=>r.records.map(p=>p.id))).toEqual([[...ids],[ids[0]],[ids[1]]]);
    expect(result[1]?.quota).toBeNull();expect(result[2]?.quota).toBeNull();
    expect(new Set([list,detail,b].map(r=>JSON.stringify(keys.request(r,'test')))).size).toBe(3);
  });
  it('rejects a different resource at the installed interceptor and denies writes',async()=>{
    server.resetHandlers(...createAdminAccommodationPropertiesHandlers('ACTIVE_RECORDS',list));
    const options=adminAccommodationPropertiesMockQueryOptions(detail,'ACTIVE_RECORDS',(...args)=>globalThis.fetch(...args));
    await expect(options.queryFn({signal:signal()})).rejects.toMatchObject({statusCode:403});
    const response=await fetch('https://accommodation-properties.test.invalid/read-model',{method:'POST'});
    expect(response.status).toBe(405);
  });
  it.each([['EMPTY_DATA','No property records'],['SERVER_500_ERROR','Unable to load property'],['UNAUTHORIZED_401','Session expired'],['FORBIDDEN_403','Access restricted']] as const)('renders %s without stale cards',async(scenario,message)=>{
    render(<AdminAccommodationPropertiesHarness transport={transport}/>);
    await screen.findByRole('heading',{name:'Sunrise PG'});change('Scenario',scenario);
    await screen.findByRole('heading',{name:message});expect(screen.queryByRole('heading',{name:'Sunrise PG'})).toBeNull();
    if(scenario==='SERVER_500_ERROR'){click('Retry');await screen.findByRole('heading',{name:message});}
  });
  it('shows loading then timeout after the real configured delay',async()=>{
    render(<AdminAccommodationPropertiesHarness transport={transport}/>);
    await screen.findByRole('heading',{name:'Sunrise PG'});change('Scenario','NETWORK_TIMEOUT');
    await screen.findByRole('heading',{name:'Loading properties'});
    await screen.findByRole('heading',{name:'Request timed out'},{timeout:20000});
    expect(screen.getByRole('button',{name:'Retry'})).toBeTruthy();
  },25000);
  it('switches property and language without leaking the previous detail',async()=>{
    render(<AdminAccommodationPropertiesHarness transport={transport}/>);
    await screen.findByRole('heading',{name:'Sunrise PG'});change('View','detail');change('Fixture property',ids[1]);
    await screen.findByRole('heading',{name:'Moonlight PG'});expect(screen.queryByRole('heading',{name:'Sunrise PG'})).toBeNull();
    change('Language','hi');await screen.findByRole('heading',{name:'संपत्ति अवलोकन'});
  });
  it('rejects mismatched owner and masks contact fields in a synthetic projection',()=>{
    const snapshot=createAdminAccommodationPropertiesFixture(list);
    render(<AdminAccommodationPropertiesDirectoryContent request={{...list,scope:{...scope,ownerId:'foreign'}}} snapshot={snapshot}/>);
    expect(screen.getByRole('heading',{name:'Access restricted'})).toBeTruthy();
    cleanup();const single=createAdminAccommodationPropertiesFixture(detail);const record=single.records[0];if(!record)throw new Error('fixture');
    record.contactPhone='SYNTHETIC-PRIVATE';record.information.website='https://private.test.invalid';
    render(<AdminAccommodationPropertiesInformationView request={detail} snapshot={single}/>);
    expect(screen.queryByText('SYNTHETIC-PRIVATE')).toBeNull();expect(screen.queryByText('https://private.test.invalid')).toBeNull();
    click(en.editDraft);expect((screen.getByLabelText(en.contactPhone) as HTMLInputElement).value).toBe('');
    change(en.name,'');click(en.validate);expect(screen.getByLabelText(en.name).getAttribute('aria-invalid')).toBe('true');
    change(en.name,'Local draft');click(en.validate);expect(screen.getByText(en.validated)).toBeTruthy();
    expect((screen.getByRole('button',{name:en.save}) as HTMLButtonElement).disabled).toBe(true);click(en.cancel);click(en.discard);
    expect(screen.getByText(/Sunrise PG · Local preview only/)).toBeTruthy();
  });
  it('validates creation locally, calculates counts, and discards without saving',()=>{
    render(<AdminAccommodationPropertiesCreateContent/>);click('Next');expect(screen.getByRole('alert')).toBeTruthy();
    change('Property name *','Demo property');click('Next');change('Complete address *','Test address');change('City *','Test city');change('Pincode *','123456');click('Next');
    change('Single rooms','1');change('Double sharing rooms','2');change('Triple sharing rooms','3');expect(screen.getByText(/Rooms: 6 · Beds: 14/)).toBeTruthy();
    click('Next');fireEvent.click(screen.getByRole('checkbox',{name:'Wifi'}));click('Next');
    change('Photo URLs (comma separated)','javascript:bad');click('Validate local draft');expect(screen.getByLabelText('Photo URLs (comma separated)').getAttribute('aria-invalid')).toBe('true');change('Photo URLs (comma separated)','https://photo.test.invalid/example');click('Validate local draft');expect(screen.getByText('Local draft validation passed. Nothing has been saved.')).toBeTruthy();
    expect((screen.getByRole('button',{name:'Create property — unavailable'}) as HTMLButtonElement).disabled).toBe(true);
    click('Discard draft');click('Discard');expect((screen.getByLabelText('Property name *') as HTMLInputElement).value).toBe('');
  });
  it('preserves unknown, empty and populated pricing and never saves a local rule',()=>{
    const snapshot=createAdminAccommodationPropertiesFixture(detail);const record=snapshot.records[0];if(!record)throw new Error('fixture');
    const {rerender}=render(<AdminAccommodationPropertiesPricingRulesView request={detail} snapshot={snapshot}/>);
    expect(screen.getByText(en.pricingUnknown)).toBeTruthy();record.pricingRules=[];rerender(<AdminAccommodationPropertiesPricingRulesView request={detail} snapshot={snapshot}/>);expect(screen.getByText(en.pricingEmpty)).toBeTruthy();
    record.pricingRules=[{id:'fixture-rule',propertyId:ids[0],name:'Synthetic seasonal rule',startMonth:11,endMonth:2,adjustmentType:'percentage',adjustmentValue:-5}];
    rerender(<AdminAccommodationPropertiesPricingRulesView request={detail} snapshot={snapshot}/>);expect(screen.getByText('Synthetic seasonal rule')).toBeTruthy();
    expect((screen.getByRole('button',{name:en.deleteRule}) as HTMLButtonElement).disabled).toBe(true);
    click(en.addRuleDraft);click(en.validate);expect(screen.getByRole('alert')).toBeTruthy();change(en.ruleName,'Test rule');change(en.startMonth,'11');change(en.endMonth,'2');change(en.adjustmentValue,'-5');click(en.validate);expect(screen.getByText(en.validated)).toBeTruthy();
    expect((screen.getByRole('button',{name:en.addRule}) as HTMLButtonElement).disabled).toBe(true);
  });
  it('blocks production reads, all ten mutation variants and poisoned cache',async()=>{
    const snapshot=createAdminAccommodationPropertiesFixture(list);const client=new QueryClient();client.setQueryData(keys.blocked,snapshot);
    render(<QueryClientProvider client={client}><AdminAccommodationPropertiesMain/></QueryClientProvider>);
    expect(screen.getByRole('heading',{name:'Property access unavailable'})).toBeTruthy();expect(screen.queryByText('Sunrise PG')).toBeNull();
    await expect(getAdminAccommodationProperties(list)).rejects.toMatchObject({code:'CONTRACT_MISSING'});
    const propertyId=ids[0];const r=createAdminAccommodationPropertiesFixture(detail).records[0];if(!r)throw new Error('fixture');
    const {agreement: _agreement,logoUrl: _logo,...info}=r.information;
    const draft={...info,name:r.name,description:r.description,address:r.address,city:r.city,pincode:r.pincode,landmark:r.landmark,contactName:null,contactPhone:null};
    const operations:AdminAccommodationPropertiesMutation[]=[{kind:'create',draft:createAdminAccommodationPropertiesDraft()},{kind:'editInformation',propertyId,draft},{kind:'suspend',propertyId},{kind:'archive',propertyId},{kind:'delete',propertyId},{kind:'createPricingRule',propertyId,draft:{name:'Test',startMonth:1,endMonth:2,adjustmentType:'fixed',adjustmentValue:10}},{kind:'deletePricingRule',propertyId,ruleId:'fixture-rule'},{kind:'uploadLogo',propertyId},{kind:'uploadPhotos',propertyId},{kind:'replaceAgreement',propertyId}];
    for(const operation of operations)await expect(mutateAdminAccommodationProperties(scope,operation)).rejects.toMatchObject({code:'CONTRACT_MISSING'});
    cleanup();client.clear();
  });
  it('validates numeric boundaries and locale parity',()=>{
    expect(estimateAdminAccommodationPropertiesProvisioning({...createAdminAccommodationPropertiesDraft(),singleRoomsCount:1,doubleRoomsCount:2,tripleRoomsCount:3})).toEqual({rooms:6,beds:14,mode:'explicit'});
    expect(estimateAdminAccommodationPropertiesProvisioning({...createAdminAccommodationPropertiesDraft(),singleRoomsCount:-1})).toBeNull();
    expect(adminAccommodationPropertiesPricingDraftSchema.safeParse({name:'x',startMonth:13,endMonth:1,adjustmentType:'fixed',adjustmentValue:0}).success).toBe(false);
    expect(Object.keys(en).sort()).toEqual(Object.keys(hi).sort());
  });
});
