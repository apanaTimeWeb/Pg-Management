import { createAdminAccommodationPropertiesFixture } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/mocks/fixtures/admin_accommodation_properties.fixtures';
import type { AdminAccommodationPropertiesEnvelope, AdminAccommodationPropertiesRequest } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/types/admin_accommodation_properties.types';
export const ADMIN_ACCOMMODATION_PROPERTIES_SCENARIOS={
  ACTIVE_RECORDS:{status:200,delayMs:0},EMPTY_DATA:{status:200,delayMs:0},SERVER_500_ERROR:{status:500,delayMs:0},
  NETWORK_TIMEOUT:{status:504,delayMs:15000},UNAUTHORIZED_401:{status:401,delayMs:0},FORBIDDEN_403:{status:403,delayMs:0},
} as const;
export type AdminAccommodationPropertiesScenario=keyof typeof ADMIN_ACCOMMODATION_PROPERTIES_SCENARIOS;
export function createAdminAccommodationPropertiesScenario(scenario:AdminAccommodationPropertiesScenario,request:AdminAccommodationPropertiesRequest){
  const fixture=createAdminAccommodationPropertiesFixture(request);
  const config=ADMIN_ACCOMMODATION_PROPERTIES_SCENARIOS[scenario];
  const requestId=`fixture-properties-${scenario}`;
  let envelope:AdminAccommodationPropertiesEnvelope;
  if(scenario==='ACTIVE_RECORDS'||scenario==='EMPTY_DATA'){
    const data=scenario==='ACTIVE_RECORDS'?fixture.records:[];
    envelope={success:true,requestId,message:'Test fixture',data,meta:{total:data.length,request:fixture.request,quota:scenario==='ACTIVE_RECORDS'?fixture.quota:null}};
  }else{envelope={success:false,requestId,message:'Simulated property failure',data:null,errorCode:scenario,statusCode:config.status};}
  return {...config,envelope};
}
