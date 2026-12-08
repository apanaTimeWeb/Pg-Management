'use client';
import { useState } from 'react';
import { estimateAdminAccommodationPropertiesProvisioning } from '../api/admin_accommodation_properties.api';
import { ADMIN_ACCOMMODATION_PROPERTIES_ROUTES } from '../config/admin_accommodation_properties.url_config';
import type { AdminAccommodationPropertiesCreateDraft, AdminAccommodationPropertiesQuota } from '../types/admin_accommodation_properties.types';
import { adminAccommodationPropertiesCreateDraftSchema } from '../schemas/admin_accommodation_properties.schemas';
import { useAdminAccommodationPropertiesData } from '../hooks/useAdminAccommodationPropertiesData';
import { AdminAccommodationPropertiesEmptyState, adminAccommodationPropertiesTranslate } from './AdminAccommodationPropertiesEmptyState';
import type { AdminAccommodationPropertiesLanguage } from './AdminAccommodationPropertiesEmptyState';
import { AdminAccommodationPropertiesCreateBasicInfo } from './AdminAccommodationPropertiesCreateBasicInfo';
import type { AdminAccommodationPropertiesDraftChange } from './AdminAccommodationPropertiesCreateBasicInfo';
import { AdminAccommodationPropertiesCreateLocation } from './AdminAccommodationPropertiesCreateLocation';
import { AdminAccommodationPropertiesCreateConfig } from './AdminAccommodationPropertiesCreateConfig';
import { AdminAccommodationPropertiesCreateAmenities } from './AdminAccommodationPropertiesCreateAmenities';
import { AdminAccommodationPropertiesCreatePhotos } from './AdminAccommodationPropertiesCreatePhotos';
export function createAdminAccommodationPropertiesDraft(): AdminAccommodationPropertiesCreateDraft {
  return {name:'',slug:'',type:'coed',description:'',address:'',city:'',pincode:'',landmark:'',contactName:'',contactPhone:'',floorsCount:1,nightEntryTime:'23:00',noticePeriodDays:30,messEnabled:false,visitorCutoff:'20:00',defaultDeposit:0,rentCycleDate:1,amenities:['Wifi','Power Backup','CCTV'],photos:[],bedsPlanned:null,generateRooms:false,singleRoomsCount:0,doubleRoomsCount:0,tripleRoomsCount:0,code:null,state:null,officialEmail:null,supportContact:null,website:null,mapsUrl:null,buildingsCount:null};
}
const groups: ReadonlyArray<ReadonlyArray<keyof AdminAccommodationPropertiesCreateDraft>> = [
 ['name','slug','type','description','code'],['address','city','pincode','landmark','contactName','contactPhone','state','officialEmail','supportContact','website','mapsUrl'],
 ['floorsCount','nightEntryTime','noticePeriodDays','messEnabled','visitorCutoff','defaultDeposit','rentCycleDate','bedsPlanned','generateRooms','singleRoomsCount','doubleRoomsCount','tripleRoomsCount','buildingsCount'],['amenities'],['photos'],
];
/** Presentation-only, for an isolated harness. Never use caller-provided quota as authorization. No submission callback. */
export function AdminAccommodationPropertiesCreateContent({language='en',quota=null}:{language?:AdminAccommodationPropertiesLanguage;quota?:AdminAccommodationPropertiesQuota|null}) {
 const t=adminAccommodationPropertiesTranslate(language);
 const [draft,setDraft]=useState(createAdminAccommodationPropertiesDraft);
 const [rawPhotos,setRawPhotos]=useState('');
 const [step,setStep]=useState(0);
 const [invalidFields,setInvalidFields]=useState<Array<keyof AdminAccommodationPropertiesCreateDraft>>([]);
 const [validated,setValidated]=useState(false);
 const [confirmReset,setConfirmReset]=useState(false);
 const change:AdminAccommodationPropertiesDraftChange=(key,value)=>{setDraft(prev=>({...prev,[key]:value}));setValidated(false);setInvalidFields(prev=>prev.filter(k=>k!==key));};
 const labels=[t('Basic','मूल'),t('Location','स्थान'),t('Configuration','विन्यास'),t('Amenities','सुविधाएँ'),t('Photos','फ़ोटो')];
 const errors: Partial<Record<keyof AdminAccommodationPropertiesCreateDraft,string>>={};
 invalidFields.forEach(k=>{errors[k]=t('Enter a valid value','मान्य मान दर्ज करें');});
 const props={draft,change,errors,t};
 function validate(all:boolean) {
   const parsed=adminAccommodationPropertiesCreateDraftSchema.safeParse(draft);
   const invalid=parsed.success?[]:groups.flat().filter(k=>parsed.error.issues.some(issue=>issue.path[0]===k));
   if(!estimateAdminAccommodationPropertiesProvisioning(draft)&&!invalid.includes('singleRoomsCount'))invalid.push('singleRoomsCount');
   const accepted=parsed.success&&invalid.length===0;
   setInvalidFields(invalid);setValidated(all&&accepted);
   if(all&&!accepted){const first=groups.findIndex(keys=>keys.some(k=>invalid.includes(k)));if(first>=0)setStep(first);return;}
   if(!all&&!invalid.some(k=>groups[step]?.includes(k)))setStep(s=>Math.min(s+1,4));
 }
 function reset(){setDraft(createAdminAccommodationPropertiesDraft());setRawPhotos('');setStep(0);setInvalidFields([]);setValidated(false);setConfirmReset(false);}
 const format=(v:number|null|undefined)=>v==null?'—':new Intl.NumberFormat(language==='hi'?'hi-IN':'en-IN').format(v);
 return <section className="min-w-0 space-y-5 rounded-xl border border-border bg-card p-4 text-primary-text sm:p-6" lang={language}>
 <h1 className="text-xl font-semibold">{t('Add new property — local draft','नई संपत्ति जोड़ें — स्थानीय ड्राफ़्ट')}</h1>
 <div className="space-y-2 rounded-lg border border-border bg-page p-4"><h2 className="font-semibold">{t('Subscription and quota','सदस्यता और कोटा')}</h2><p>{t('Plan','योजना')}: {quota?.planName??'—'}</p><p>{t('Properties used / limit','उपयोग की गई संपत्तियाँ / सीमा')}: {format(quota?.usedProperties)} / {format(quota?.maxProperties)}</p><p>{t('Beds used / limit','उपयोग किए गए बिस्तर / सीमा')}: {format(quota?.usedBeds)} / {format(quota?.maxBeds)}</p><p>{t('As of','दिनांक')}: {quota?.asOf??'—'}</p><p>{t('Subscription status','सदस्यता स्थिति')}: {quota?.subscriptionStatus==='active'?t('Active','सक्रिय'):quota?.subscriptionStatus==='inactive'?t('Inactive','निष्क्रिय'):quota?.subscriptionStatus==='expired'?t('Expired','समाप्त'):'—'}</p><button type="button" disabled data-planned-destination={ADMIN_ACCOMMODATION_PROPERTIES_ROUTES.subscription} className="rounded-lg border border-border bg-input px-3 py-2">{t('Manage subscription — unavailable','सदस्यता प्रबंधन — अनुपलब्ध')}</button><p className="text-sm text-secondary">{t('Quota does not establish permission to create. Server verification is missing.','कोटा निर्माण की अनुमति सिद्ध नहीं करता। सर्वर सत्यापन अनुपलब्ध है।')}</p></div>
 <nav aria-label={t('Creation steps','निर्माण चरण')}><ol className="flex flex-wrap gap-2">{labels.map((label,i)=><li key={label}><button type="button" aria-current={i===step?'step':undefined} className={`min-h-10 rounded-lg border border-border px-3 ${i===step?'bg-primary-subtle':'bg-input'} focus-visible:outline-2 focus-visible:outline-border-focus`} onClick={()=>setStep(i)}>{i+1}. {label}</button></li>)}</ol></nav>
 <form noValidate onSubmit={e=>{e.preventDefault();validate(true);}} className="space-y-5">
 {step===0&&<AdminAccommodationPropertiesCreateBasicInfo {...props}/>}{step===1&&<AdminAccommodationPropertiesCreateLocation {...props}/>}{step===2&&<AdminAccommodationPropertiesCreateConfig {...props}/>}{step===3&&<AdminAccommodationPropertiesCreateAmenities {...props}/>}{step===4&&<AdminAccommodationPropertiesCreatePhotos {...props} rawPhotos={rawPhotos} onRawPhotos={setRawPhotos}/>}
 {invalidFields.length>0&&<p role="alert" className="text-sm text-danger">{t('Review invalid fields before continuing.','आगे बढ़ने से पहले अमान्य फ़ील्ड जाँचें।')}</p>}
 {validated&&<p role="status" className="text-sm">{t('Local draft validation passed. Nothing has been saved.','स्थानीय ड्राफ़्ट सत्यापन सफल। कुछ भी सहेजा नहीं गया।')}</p>}
 <div className="flex flex-wrap gap-2"><button type="button" disabled={step===0} onClick={()=>setStep(s=>Math.max(0,s-1))} className="rounded-lg border border-border bg-input px-4 py-2">{t('Previous','पिछला')}</button>{step<4?<button type="button" onClick={()=>validate(false)} className="rounded-lg border border-border bg-input px-4 py-2">{t('Next','अगला')}</button>:<button type="submit" className="rounded-lg border border-border bg-input px-4 py-2">{t('Validate local draft','स्थानीय ड्राफ़्ट जाँचें')}</button>}
 <button type="button" onClick={()=>setConfirmReset(true)} className="rounded-lg border border-border bg-input px-4 py-2">{t('Discard draft','ड्राफ़्ट हटाएँ')}</button><button type="button" disabled className="rounded-lg border border-border bg-input px-4 py-2">{t('Create property — unavailable','संपत्ति बनाएँ — अनुपलब्ध')}</button></div>
 {confirmReset&&<div role="group" aria-label={t('Discard confirmation','हटाने की पुष्टि')} className="space-y-2 border border-border rounded-lg p-3"><p>{t('Discard the unsaved local draft?','बिना सहेजा ड्राफ़्ट हटाएँ?')}</p><div className="flex flex-wrap gap-2"><button type="button" onClick={reset} className="border border-border rounded-lg px-4 py-2">{t('Discard','हटाएँ')}</button><button type="button" onClick={()=>setConfirmReset(false)} className="border border-border rounded-lg px-4 py-2">{t('Keep editing','संपादन जारी रखें')}</button></div></div>}
 </form></section>;
}
/** Production composition deliberately cannot mount the draft or accept fixture data. */
export function AdminAccommodationPropertiesCreateMain(){
 const state=useAdminAccommodationPropertiesData(null);
 return <AdminAccommodationPropertiesEmptyState state={state.status}/>;
}
