/** Test harness only. Reserved origin; no credentials, real endpoints or mock mutation success. */
import { delay,http,HttpResponse } from 'msw';
import { ADMIN_ACCOMMODATION_PROPERTIES_QUERY_KEYS } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/api/admin_accommodation_properties.query_keys';
import { adminAccommodationPropertiesRequestSchema,adminAccommodationPropertiesSameRequest,parseAdminAccommodationPropertiesEnvelope } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/schemas/admin_accommodation_properties.schemas';
import { createAdminAccommodationPropertiesFixture } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/mocks/fixtures/admin_accommodation_properties.fixtures';
import { createAdminAccommodationPropertiesScenario } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/mocks/scenarios/admin_accommodation_properties.scenarios';
import type { AdminAccommodationPropertiesScenario } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/mocks/scenarios/admin_accommodation_properties.scenarios';
import type { AdminAccommodationPropertiesRequest,AdminAccommodationPropertiesSnapshot } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/types/admin_accommodation_properties.types';
const MOCK_URL='https://accommodation-properties.test.invalid/read-model';
function validated(request:AdminAccommodationPropertiesRequest):AdminAccommodationPropertiesRequest {
  const parsed=adminAccommodationPropertiesRequestSchema.parse(request);createAdminAccommodationPropertiesFixture(parsed);return parsed;
}
function denied(status:403|405){return HttpResponse.json({success:false,requestId:'fixture-properties-denied',message:'Fixture request denied',data:null,errorCode:status===403?'FORBIDDEN_403':'METHOD_NOT_ALLOWED',statusCode:status},{status});}
/** Handler accepts only the exact list or detail request pinned at installation. */
export function createAdminAccommodationPropertiesHandlers(scenario:AdminAccommodationPropertiesScenario,scope:AdminAccommodationPropertiesRequest){
  const expected=validated(scope);
  return [http.get(MOCK_URL,async({request})=>{
    let candidate:AdminAccommodationPropertiesRequest;
    try{const values=new URL(request.url).searchParams.getAll('fixtureRequest');if(values.length!==1||values[0]===undefined)return denied(403);
      candidate=validated(adminAccommodationPropertiesRequestSchema.parse(JSON.parse(values[0])));
    }catch{return denied(403);}
    if(!adminAccommodationPropertiesSameRequest(candidate,expected))return denied(403);
    const result=createAdminAccommodationPropertiesScenario(scenario,expected);
    if(result.delayMs)await delay(result.delayMs);
    return HttpResponse.json(result.envelope,{status:result.status});
  }),http.all(MOCK_URL,()=>denied(405))];
}
export class AdminAccommodationPropertiesMockError extends Error {
  constructor(readonly statusCode:number,readonly errorCode:string){super(errorCode);this.name='AdminAccommodationPropertiesMockError';}
}
export function adminAccommodationPropertiesMockQueryOptions(scope:AdminAccommodationPropertiesRequest,scenario:AdminAccommodationPropertiesScenario,testFetch:typeof fetch){
  const expected=validated(scope);
  return {queryKey:[...ADMIN_ACCOMMODATION_PROPERTIES_QUERY_KEYS.request(expected,'test'),scenario] as const,retry:false as const,
    queryFn:async({signal}:{signal:AbortSignal}):Promise<AdminAccommodationPropertiesSnapshot>=>{
      const url=new URL(MOCK_URL);url.searchParams.set('fixtureRequest',JSON.stringify(expected));
      const response=await testFetch(url,{signal,credentials:'omit',redirect:'error',cache:'no-store'});
      const result=parseAdminAccommodationPropertiesEnvelope(await response.json(),expected);
      if(!result.success){if(response.status!==result.statusCode)throw new Error('Mock status mismatch');throw new AdminAccommodationPropertiesMockError(result.statusCode,result.errorCode);}
      if(response.status!==200)throw new Error('Mock status mismatch');
      return {request:result.meta.request,records:result.data,quota:result.meta.quota};
    }};
}
