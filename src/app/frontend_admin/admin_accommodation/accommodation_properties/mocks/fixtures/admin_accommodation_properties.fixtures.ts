/** Deterministic test-only projections of B03 ID114 (two properties, room/bed/invoice counts, subscription). */
import type { AdminAccommodationPropertiesInformation, AdminAccommodationPropertiesRecord, AdminAccommodationPropertiesRequest, AdminAccommodationPropertiesScope, AdminAccommodationPropertiesSnapshot } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/types/admin_accommodation_properties.types';
export const ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_SCOPE: AdminAccommodationPropertiesScope = Object.freeze({
  tenantId:'fixture-properties-tenant',branchId:null,userId:'fixture-properties-user',ownerId:'fixture-properties-owner',
});
export const ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_IDS=Object.freeze(['fixture-property-a','fixture-property-b'] as const);
const asOf='2024-08-31T00:00:00Z';
function unknownInformation():AdminAccommodationPropertiesInformation {
  return {code:null,state:null,officialEmail:null,website:null,mapsUrl:null,supportContact:null,facebook:null,instagram:null,logoUrl:null,
    gateOpen:null,gateClose:null,checkIn:null,checkOut:null,houseRules:null,agreement:null};
}
function records():AdminAccommodationPropertiesRecord[] {
  const common={ownerId:ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_SCOPE.ownerId,city:'Bangalore',contactName:null,contactPhone:null,
    noticePeriodDays:30,messEnabled:true,rentCycleDate:1,updatedAt:asOf,status:null,pricingRules:null};
  return [
    {...common,id:ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_IDS[0],name:'Sunrise PG',slug:'sunrise-pg',type:'boys',address:'12, MG Road',pincode:'560001',landmark:'Near Metro Station',description:'Premium boys PG with all amenities.',
      photos:[],managers:[{id:'fixture-manager-a',name:null,phone:null,email:null}],floorsCount:3,amenities:['wifi','meals','laundry','ac','parking'],nightEntryTime:'22:00',visitorCutoff:'20:00',defaultDeposit:10000,bedsPlanned:30,createdAt:'2023-01-15T00:00:00Z',information:unknownInformation(),
      metrics:{rooms:5,buildings:null,totalBeds:10,occupiedBeds:7,vacantBeds:3,occupancyPercent:70,monthlyCollection:34000,collectionMonth:'2024-08',hygieneRating:null,assignedManagerName:null}},
    {...common,id:ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_IDS[1],name:'Moonlight PG',slug:'moonlight-pg',type:'girls',address:'45, Brigade Road',pincode:'560025',landmark:'Near City Mall',description:'Safe and comfortable girls PG.',
      photos:[],managers:[],floorsCount:2,amenities:['wifi','meals','security','cctv'],nightEntryTime:'21:00',visitorCutoff:'19:00',defaultDeposit:8000,bedsPlanned:20,createdAt:'2023-03-10T00:00:00Z',information:unknownInformation(),
      metrics:{rooms:3,buildings:null,totalBeds:5,occupiedBeds:3,vacantBeds:2,occupancyPercent:60,monthlyCollection:15000,collectionMonth:'2024-08',hygieneRating:null,assignedManagerName:null}},
  ];
}
export function createAdminAccommodationPropertiesFixture(request:AdminAccommodationPropertiesRequest):AdminAccommodationPropertiesSnapshot {
  const s=request.scope, e=ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_SCOPE;
  if(s.tenantId!==e.tenantId||s.branchId!==e.branchId||s.userId!==e.userId||s.ownerId!==e.ownerId)throw new Error('Foreign fixture scope');
  if(request.kind!=='list'&&request.kind!=='detail')throw new Error('Invalid fixture request');
  if(request.kind==='detail'&&!ADMIN_ACCOMMODATION_PROPERTIES_FIXTURE_IDS.some(id=>id===request.propertyId))throw new Error('Foreign fixture property');
  const all=records();
  return {request:{...request,scope:{...s}},records:request.kind==='list'?all:all.filter(r=>r.id===request.propertyId),
    quota:request.kind==='list'?{planId:'p2',planName:'Premium',subscriptionStatus:'active',usedProperties:2,maxProperties:5,usedBeds:15,maxBeds:500,asOf,canCreate:null}:null};
}
