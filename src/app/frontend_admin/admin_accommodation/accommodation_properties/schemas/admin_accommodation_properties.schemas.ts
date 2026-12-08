import { z } from 'zod';
import type { AdminAccommodationPropertiesEnvelope, AdminAccommodationPropertiesRequest } from '@/app/frontend_admin/admin_accommodation/accommodation_properties/types/admin_accommodation_properties.types';
const id = z.string().min(1).max(200).refine(v=>v.trim()===v && !/[\s\x00-\x1f]/.test(v));
const count=z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
const money=z.number().finite().nonnegative();
const time=z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/);
const text=z.string().max(10000);
const requiredText=text.trim().min(1);
const url=z.string().max(2048).refine(v=>{try {const u=new URL(v);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password;}catch{return false;}});
const iso=z.string().datetime({offset:true});
const type=z.enum(['boys','girls','coed']);
const rentDay=z.number().int().min(1).max(28);
const month=z.number().int().min(1).max(12);
const strings=z.array(requiredText);
const scope=z.strictObject({tenantId:id,branchId:id.nullable(),userId:id,ownerId:id});
export const adminAccommodationPropertiesRequestSchema=z.discriminatedUnion('kind',[
  z.strictObject({scope,kind:z.literal('list')}),z.strictObject({scope,kind:z.literal('detail'),propertyId:id}),
]);
const pricingFields={name:requiredText,startMonth:month,endMonth:month,adjustmentType:z.enum(['percentage','fixed']),adjustmentValue:z.number().finite()};
export const adminAccommodationPropertiesPricingDraftSchema=z.strictObject(pricingFields);
const pricing=z.strictObject({id,propertyId:id,...pricingFields});
const informationFields={code:text.nullable(),state:text.nullable(),officialEmail:z.string().email().nullable(),
  website:url.nullable(),mapsUrl:url.nullable(),supportContact:text.nullable(),facebook:url.nullable(),instagram:url.nullable(),
  gateOpen:time.nullable(),gateClose:time.nullable(),checkIn:time.nullable(),checkOut:time.nullable(),houseRules:strings.nullable()};
const information=z.strictObject({...informationFields,logoUrl:url.nullable(),agreement:z.strictObject({id,name:requiredText,mediaType:text.nullable(),sizeBytes:count.nullable()}).nullable()});
const metrics=z.strictObject({rooms:count.nullable(),buildings:count.nullable(),totalBeds:count.nullable(),occupiedBeds:count.nullable(),vacantBeds:count.nullable(),
  occupancyPercent:z.number().min(0).max(100).nullable(),monthlyCollection:money.nullable(),collectionMonth:z.string().regex(/^\d{4}-(?:0[1-9]|1[0-2])$/).nullable(),hygieneRating:z.number().min(0).max(5).nullable(),assignedManagerName:text.nullable()}).superRefine((m,ctx)=>{
    if(m.totalBeds!==null&&((m.occupiedBeds!==null&&m.occupiedBeds>m.totalBeds)||(m.vacantBeds!==null&&m.vacantBeds>m.totalBeds)||(m.occupiedBeds!==null&&m.vacantBeds!==null&&m.occupiedBeds+m.vacantBeds>m.totalBeds)))ctx.addIssue({code:'custom',message:'Invalid bed counts'});
    if((m.monthlyCollection===null)!==(m.collectionMonth===null))ctx.addIssue({code:'custom',message:'Collection amount requires a reporting month'});
    if(m.totalBeds===0&&m.occupancyPercent!==null)ctx.addIssue({code:'custom',message:'Undefined occupancy at zero capacity'});
  });
const shared={name:requiredText,description:text,address:requiredText,city:requiredText,pincode:requiredText,landmark:text};
const rules={floorsCount:count,nightEntryTime:time,noticePeriodDays:count,messEnabled:z.boolean(),visitorCutoff:time,defaultDeposit:money,rentCycleDate:rentDay,amenities:strings,photos:z.array(url)};
export const adminAccommodationPropertiesRecordSchema=z.strictObject({id,ownerId:id,...shared,slug:requiredText,type,contactName:text.nullable(),contactPhone:text.nullable(),...rules,bedsPlanned:count,
  createdAt:iso,updatedAt:iso,status:z.enum(['active','maintenance','suspended','archived']).nullable(),information,metrics,
  managers:z.array(z.strictObject({id,name:text.nullable(),phone:text.nullable(),email:text.nullable()})).nullable(),pricingRules:z.array(pricing).nullable()}).superRefine((r,ctx)=>{
    if(r.pricingRules?.some(p=>p.propertyId!==r.id))ctx.addIssue({code:'custom',message:'Foreign pricing rule'});
  });
/** Form-only validation; does not establish server uniqueness, upload or quota authorization. */
export const adminAccommodationPropertiesCreateDraftSchema=z.strictObject({...shared,slug:text,type,contactName:text,contactPhone:text,...rules,
  bedsPlanned:count.nullable(),generateRooms:z.boolean(),singleRoomsCount:count,doubleRoomsCount:count,tripleRoomsCount:count,
  code:text.nullable(),state:text.nullable(),officialEmail:z.string().email().nullable(),supportContact:text.nullable(),website:url.nullable(),mapsUrl:url.nullable(),buildingsCount:count.nullable()});
export const adminAccommodationPropertiesInformationDraftSchema=z.strictObject({...shared,contactName:text.nullable(),contactPhone:text.nullable(),...informationFields});
const quota=z.strictObject({planId:id.nullable(),planName:text.nullable(),subscriptionStatus:z.enum(['active','inactive','expired']).nullable(),usedProperties:count.nullable(),maxProperties:count.nullable(),usedBeds:count.nullable(),maxBeds:count.nullable(),asOf:iso.nullable(),canCreate:z.boolean().nullable()});
const envelope=z.discriminatedUnion('success',[
  z.strictObject({success:z.literal(true),requestId:id,message:text,data:z.array(adminAccommodationPropertiesRecordSchema),meta:z.strictObject({total:count,request:adminAccommodationPropertiesRequestSchema,quota:quota.nullable()})}),
  z.strictObject({success:z.literal(false),requestId:id,message:text,data:z.null(),errorCode:id,statusCode:z.number().int().min(400).max(599)}),
]);
export function adminAccommodationPropertiesSameRequest(a:AdminAccommodationPropertiesRequest,b:AdminAccommodationPropertiesRequest):boolean {
  return a.scope.tenantId===b.scope.tenantId&&a.scope.branchId===b.scope.branchId&&a.scope.userId===b.scope.userId&&a.scope.ownerId===b.scope.ownerId&&a.kind===b.kind&&(a.kind==='list'||(b.kind==='detail'&&a.propertyId===b.propertyId));
}
export function parseAdminAccommodationPropertiesEnvelope(input:unknown,expected:AdminAccommodationPropertiesRequest):AdminAccommodationPropertiesEnvelope {
  const parsed=envelope.parse(input);
  if(parsed.success){
    if(!adminAccommodationPropertiesSameRequest(parsed.meta.request,expected)||parsed.meta.total!==parsed.data.length||
      new Set(parsed.data.map(r=>r.id)).size!==parsed.data.length||parsed.data.some(r=>r.ownerId!==expected.scope.ownerId)||
      (expected.kind==='detail'&&(parsed.data.length>1||parsed.data.some(r=>r.id!==expected.propertyId)||parsed.meta.quota!==null))) throw new Error('Invalid property response scope or count');
  }
  return parsed;
}
