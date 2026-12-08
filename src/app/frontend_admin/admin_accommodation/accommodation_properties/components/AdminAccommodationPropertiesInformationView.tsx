'use client';
import { useId, useState } from 'react';
import en from '../locales/admin_accommodation_properties_en.json';
import hi from '../locales/admin_accommodation_properties_hi.json';
import { adminAccommodationPropertiesInformationDraftSchema, adminAccommodationPropertiesSameRequest, parseAdminAccommodationPropertiesEnvelope } from '../schemas/admin_accommodation_properties.schemas';
import type { AdminAccommodationPropertiesInformationDraft, AdminAccommodationPropertiesRecord, AdminAccommodationPropertiesRequest, AdminAccommodationPropertiesSnapshot } from '../types/admin_accommodation_properties.types';
import { AdminAccommodationPropertiesEmptyState } from './AdminAccommodationPropertiesEmptyState';
import type { AdminAccommodationPropertiesLanguage } from './AdminAccommodationPropertiesEmptyState';
export type AdminAccommodationPropertiesCopyKey=keyof typeof en;
export const adminAccommodationPropertiesCopy=(language:AdminAccommodationPropertiesLanguage)=>(key:AdminAccommodationPropertiesCopyKey):string=>(language==='hi'?hi:en)[key];
export const adminAccommodationPropertiesNumber=(language:AdminAccommodationPropertiesLanguage,v:number|null,currency=false):string=>v===null?'—':new Intl.NumberFormat(language==='hi'?'hi-IN':'en-IN',currency?{style:'currency',currency:'INR',maximumFractionDigits:2}:{}).format(v);
export type AdminAccommodationPropertiesPresentationResult={status:'ready';snapshot:AdminAccommodationPropertiesSnapshot}|{status:'forbidden'|'error'|'empty'};
/** Re-check isolated presentation props with the existing test/read-model parser. No I/O, permission claim or production transport. */
export function validateAdminAccommodationPropertiesPresentation(request:AdminAccommodationPropertiesRequest,snapshot:AdminAccommodationPropertiesSnapshot,kind:'list'|'detail'):AdminAccommodationPropertiesPresentationResult {
 try {
   if(request.kind!==kind||!adminAccommodationPropertiesSameRequest(request,snapshot.request)||snapshot.records.some(r=>r.ownerId!==request.scope.ownerId)||new Set(snapshot.records.map(r=>r.id)).size!==snapshot.records.length||(request.kind==='detail'&&(snapshot.records.length>1||snapshot.quota!==null||snapshot.records.some(r=>r.id!==request.propertyId))))return {status:'forbidden'};
   const parsed=parseAdminAccommodationPropertiesEnvelope({success:true,requestId:'presentation-validation',message:'',data:snapshot.records,meta:{total:snapshot.records.length,request:snapshot.request,quota:snapshot.quota}},request);
   if(!parsed.success)return {status:'error'};
   if(kind==='detail'&&parsed.data.length===0)return {status:'empty'};
   return {status:'ready',snapshot:{request:parsed.meta.request,records:parsed.data,quota:parsed.meta.quota}};
 }catch{return {status:'error'};}
}
/** Keyed reset prevents edits from surviving identity, resource or version changes. */
export function adminAccommodationPropertiesDraftKey(request:AdminAccommodationPropertiesRequest,record:AdminAccommodationPropertiesRecord):string {
 return JSON.stringify([request.scope.tenantId,request.scope.branchId,request.scope.userId,request.scope.ownerId,record.id,record.updatedAt]);
}
const inputClass='min-w-0 w-full rounded-lg border border-border bg-input p-2 text-primary-text focus-visible:outline-2 focus-visible:outline-border-focus';
const buttonClass='min-h-10 rounded-lg border border-border bg-input px-3 py-2 focus-visible:outline-2 focus-visible:outline-border-focus';
const groups:ReadonlyArray<{title:AdminAccommodationPropertiesCopyKey;fields:ReadonlyArray<Exclude<keyof AdminAccommodationPropertiesInformationDraft,'houseRules'>>}>=[
 {title:'propertyDetails',fields:['name','description','address','city','pincode','landmark','code','state','mapsUrl']},
 {title:'timingsRules',fields:['gateOpen','gateClose','checkIn','checkOut']},
 {title:'contactDetails',fields:['contactName','contactPhone','officialEmail','supportContact','website']},
 {title:'socialLinks',fields:['facebook','instagram']}
];
const sensitive=new Set<keyof AdminAccommodationPropertiesInformationDraft>(['contactName','contactPhone','officialEmail','supportContact','website','mapsUrl','facebook','instagram']);
function initialDraft(r:AdminAccommodationPropertiesRecord):AdminAccommodationPropertiesInformationDraft {
 const i=r.information;
 return {name:r.name,description:r.description,address:r.address,city:r.city,pincode:r.pincode,landmark:r.landmark,code:i.code,state:i.state,contactName:null,contactPhone:null,officialEmail:null,supportContact:null,website:null,mapsUrl:null,facebook:null,instagram:null,gateOpen:i.gateOpen,gateClose:i.gateClose,checkIn:i.checkIn,checkOut:i.checkOut,houseRules:i.houseRules===null?null:[...i.houseRules]};
}
function InformationDraft({record,language}:{record:AdminAccommodationPropertiesRecord;language:AdminAccommodationPropertiesLanguage}) {
 const t=adminAccommodationPropertiesCopy(language), id=useId();
 const [editing,setEditing]=useState(false),[confirm,setConfirm]=useState(false),[draft,setDraft]=useState(()=>initialDraft(record));
 const [invalid,setInvalid]=useState<string[]>([]),[validated,setValidated]=useState(false);
 const initial=initialDraft(record);
 const display=(key:Exclude<keyof AdminAccommodationPropertiesInformationDraft,'houseRules'>)=>{
   if(sensitive.has(key)){const value=key==='contactName'||key==='contactPhone'?record[key]:record.information[key as 'officialEmail'|'supportContact'|'website'|'mapsUrl'|'facebook'|'instagram'];return value===null?'—':t('masked');}
   return initial[key]||'—';
 };
 const change=(key:Exclude<keyof AdminAccommodationPropertiesInformationDraft,'houseRules'>,value:string)=>{setDraft(old=>({...old,[key]:value===''&&!['name','description','address','city','pincode','landmark'].includes(key)?null:value}));setInvalid(old=>old.filter(k=>k!==key));setValidated(false);};
 const reset=()=>{setEditing(false);setConfirm(false);setDraft(initialDraft(record));setInvalid([]);setValidated(false);};
 return <section lang={language} className="min-w-0 space-y-4 rounded-xl border border-border bg-card p-4 text-primary-text sm:p-6">
 <h2 className="text-xl font-semibold">{t('information')}</h2><p className="text-sm text-secondary">{record.name} · {t('notSaved')}</p>
 <p className="text-sm text-secondary">{t('maskHint')}</p>
 {!editing&&<button type="button" className={buttonClass} onClick={()=>setEditing(true)}>{t('editDraft')}</button>}
 <form noValidate onSubmit={e=>{e.preventDefault();if(!editing)return;const result=adminAccommodationPropertiesInformationDraftSchema.safeParse(draft);setInvalid(result.success?[]:result.error.issues.map(i=>String(i.path[0]??'')));setValidated(result.success);}} className="space-y-4">
 {groups.map(g=><fieldset key={g.title} className="min-w-0 rounded-lg border border-border p-3"><legend className="px-1 font-semibold">{t(g.title)}</legend><div className="grid gap-3 sm:grid-cols-2">{g.fields.map(key=>{const invalidField=invalid.includes(key);const fieldId=`${id}-${key}`;return <div key={key} className="min-w-0 space-y-1">{editing?<><label htmlFor={fieldId} className="block text-sm font-medium">{t(key)}</label>{key==='description'?<textarea id={fieldId} className={inputClass} value={draft[key]??''} onChange={e=>change(key,e.target.value)} aria-invalid={invalidField} aria-describedby={invalidField?`${fieldId}-error`:undefined}/>:<input id={fieldId} className={inputClass} type={['gateOpen','gateClose','checkIn','checkOut'].includes(key)?'time':key==='officialEmail'?'email':'text'} value={draft[key]??''} onChange={e=>change(key,e.target.value)} aria-invalid={invalidField} aria-describedby={invalidField?`${fieldId}-error`:undefined}/>}{invalidField&&<p id={`${fieldId}-error`} className="text-sm text-danger">{t('invalidField')}</p>}</>:<dl><dt className="text-sm text-secondary">{t(key)}</dt><dd className="break-words font-medium">{display(key)}</dd></dl>}</div>;})}</div>
 {g.title==='timingsRules'&&(editing?<div className="mt-3 space-y-1"><label htmlFor={`${id}-houseRules`}>{t('houseRules')}</label><textarea id={`${id}-houseRules`} className={inputClass} value={draft.houseRules?.join('\n')??''} aria-invalid={invalid.includes('houseRules')} aria-describedby={invalid.includes('houseRules')?`${id}-houseRules-error`:undefined} onChange={e=>{const v=e.target.value;setDraft(old=>({...old,houseRules:v===''?null:v.split('\n')}));setInvalid(old=>old.filter(k=>k!=='houseRules'));setValidated(false);}}/>{invalid.includes('houseRules')&&<p id={`${id}-houseRules-error`} className="text-sm text-danger">{t('invalidField')}</p>}</div>:<div className="mt-3"><h3 className="font-medium">{t('houseRules')}</h3>{initial.houseRules===null?<p>{t('noRules')}</p>:initial.houseRules.length===0?<p>{t('emptyRules')}</p>:<ul className="list-disc space-y-1 pl-5">{initial.houseRules.slice(0,50).map((rule,index)=><li key={`${index}-${rule}`} className="break-words">{rule}</li>)}</ul>}{(initial.houseRules?.length??0)>50&&<p>{t('truncated')}</p>}</div>)}
 </fieldset>)}
 <div className="flex flex-wrap gap-2"><button type="button" disabled className={buttonClass}>{t('viewMaps')}</button><button type="button" disabled className={buttonClass}>{t('logo')}</button></div>
 <section className="space-y-2 rounded-lg border border-border p-3"><h3 className="font-semibold">{t('agreements')}</h3>{record.information.agreement===null?<p>{t('noAgreement')}</p>:<><p>{t('agreement')}: {t('masked')}</p><p>{t('mediaType')}: {record.information.agreement.mediaType??'—'}</p><p>{t('size')}: {adminAccommodationPropertiesNumber(language,record.information.agreement.sizeBytes)}</p></>}<div className="flex flex-wrap gap-2"><button type="button" disabled className={buttonClass}>{t('downloadAgreement')}</button><button type="button" disabled className={buttonClass}>{t('changeAgreement')}</button></div></section>
 {editing&&<><div className="flex flex-wrap gap-2"><button type="submit" className={buttonClass}>{t('validate')}</button><button type="button" disabled className={buttonClass}>{t('save')}</button><button type="button" className={buttonClass} onClick={()=>setConfirm(true)}>{t('cancel')}</button></div>{invalid.length>0&&<p role="alert" className="text-danger">{t('invalid')}</p>}{validated&&<p role="status">{t('validated')}</p>}{confirm&&<div role="group" className="space-y-2 rounded-lg border border-border p-3"><p>{t('confirmDiscard')}</p><button type="button" className={buttonClass} onClick={reset}>{t('discard')}</button> <button type="button" className={buttonClass} onClick={()=>setConfirm(false)}>{t('keepEditing')}</button></div>}</>}
 </form></section>;
}
/** Only for standalone validated read-model presentation; route wrappers remain denied. */
export function AdminAccommodationPropertiesInformationView({request,snapshot,language='en'}:{request:AdminAccommodationPropertiesRequest;snapshot:AdminAccommodationPropertiesSnapshot;language?:AdminAccommodationPropertiesLanguage}){
 const result=validateAdminAccommodationPropertiesPresentation(request,snapshot,'detail');
 if(result.status!=='ready')return <AdminAccommodationPropertiesEmptyState state={result.status} language={language}/>;
 const record=result.snapshot.records[0];if(!record)return <AdminAccommodationPropertiesEmptyState state="empty" language={language}/>;
 return <InformationDraft key={adminAccommodationPropertiesDraftKey(request,record)} record={record} language={language}/>;
}
