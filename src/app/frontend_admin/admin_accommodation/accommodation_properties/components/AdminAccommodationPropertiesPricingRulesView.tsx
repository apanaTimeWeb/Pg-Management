'use client';
import { useId, useState } from 'react';
import type { AdminAccommodationPropertiesPricingDraft, AdminAccommodationPropertiesRecord, AdminAccommodationPropertiesRequest, AdminAccommodationPropertiesSnapshot } from '../types/admin_accommodation_properties.types';
import { adminAccommodationPropertiesPricingDraftSchema } from '../schemas/admin_accommodation_properties.schemas';
import { AdminAccommodationPropertiesEmptyState } from './AdminAccommodationPropertiesEmptyState';
import type { AdminAccommodationPropertiesLanguage } from './AdminAccommodationPropertiesEmptyState';
import { adminAccommodationPropertiesCopy, adminAccommodationPropertiesNumber, adminAccommodationPropertiesDraftKey, validateAdminAccommodationPropertiesPresentation } from './AdminAccommodationPropertiesInformationView';
const inputClass='w-full min-w-0 rounded-lg border border-border bg-input p-2 text-primary-text focus-visible:outline-2 focus-visible:outline-border-focus';
const buttonClass='min-h-10 rounded-lg border border-border bg-input px-3 py-2 focus-visible:outline-2 focus-visible:outline-border-focus';
const newDraft=():AdminAccommodationPropertiesPricingDraft=>({name:'',startMonth:1,endMonth:1,adjustmentType:'percentage',adjustmentValue:0});
function PricingContent({record,language}:{record:AdminAccommodationPropertiesRecord;language:AdminAccommodationPropertiesLanguage}){
 const t=adminAccommodationPropertiesCopy(language),id=useId();
 const [open,setOpen]=useState(false),[draft,setDraft]=useState(newDraft),[invalid,setInvalid]=useState<string[]>([]),[valid,setValid]=useState(false),[confirm,setConfirm]=useState(false);
 const update=<K extends keyof AdminAccommodationPropertiesPricingDraft,>(k:K,v:AdminAccommodationPropertiesPricingDraft[K])=>{setDraft(old=>({...old,[k]:v}));setInvalid(old=>old.filter(x=>x!==k));setValid(false);};
 const numeric=(v:string)=>v.trim()===''?NaN:Number(v);
 const reset=()=>{setOpen(false);setDraft(newDraft());setInvalid([]);setValid(false);setConfirm(false);};
 return <section lang={language} className="min-w-0 space-y-4 rounded-xl border border-border bg-card p-4 text-primary-text sm:p-6"><h2 className="text-xl font-semibold">{t('pricing')}</h2><p className="text-sm text-secondary">{record.name} · {t('pricingNote')}</p>
 {record.pricingRules===null?<p>{t('pricingUnknown')}</p>:record.pricingRules.length===0?<p>{t('pricingEmpty')}</p>:<ul className="space-y-2">{record.pricingRules.slice(0,50).map(r=><li key={r.id} className="min-w-0 space-y-2 rounded-lg border border-border p-3"><h3 className="break-words font-semibold">{r.name}</h3><p>{t('startMonth')}: {adminAccommodationPropertiesNumber(language,r.startMonth)} · {t('endMonth')}: {adminAccommodationPropertiesNumber(language,r.endMonth)}</p><p>{t('adjustmentType')}: {t(r.adjustmentType)} · {t('adjustmentValue')}: {r.adjustmentValue>0?'+':''}{adminAccommodationPropertiesNumber(language,r.adjustmentValue,r.adjustmentType==='fixed')}{r.adjustmentType==='percentage'?'%':''}</p><button type="button" disabled className={buttonClass}>{t('deleteRule')}</button></li>)}</ul>}
 {(record.pricingRules?.length??0)>50&&<p>{t('truncated')}</p>}
 {!open?<button type="button" className={buttonClass} onClick={()=>setOpen(true)}>{t('addRuleDraft')}</button>:<form noValidate className="space-y-3" onSubmit={e=>{e.preventDefault();const r=adminAccommodationPropertiesPricingDraftSchema.safeParse(draft);setInvalid(r.success?[]:r.error.issues.map(i=>String(i.path[0]??'')));setValid(r.success);}}>
 <div className="grid gap-3 sm:grid-cols-2">{(['name','startMonth','endMonth','adjustmentValue'] as const).map(k=>{const label=k==='name'?'ruleName':k;const v=draft[k];const bad=invalid.includes(k);return <div key={k} className="space-y-1"><label className="block text-sm" htmlFor={`${id}-${k}`}>{t(label)}</label><input id={`${id}-${k}`} className={inputClass} type={k==='name'?'text':'number'} min={k==='startMonth'||k==='endMonth'?1:undefined} max={k==='startMonth'||k==='endMonth'?12:undefined} step={k==='adjustmentValue'?'any':undefined} value={typeof v==='number'&&!Number.isFinite(v)?'':v} aria-invalid={bad} aria-describedby={bad?`${id}-${k}-error`:undefined} onChange={e=>{if(k==='name')update(k,e.target.value);else update(k,numeric(e.target.value));}}/>{bad&&<p id={`${id}-${k}-error`} className="text-sm text-danger">{t('invalidField')}</p>}</div>;})}
 <div className="space-y-1"><label htmlFor={`${id}-adjustmentType`}>{t('adjustmentType')}</label><select id={`${id}-adjustmentType`} className={inputClass} value={draft.adjustmentType} onChange={e=>{if(e.target.value==='percentage'||e.target.value==='fixed')update('adjustmentType',e.target.value);}}><option value="percentage">{t('percentage')}</option><option value="fixed">{t('fixed')}</option></select></div></div>
 {invalid.length>0&&<p role="alert" className="text-danger">{t('invalid')}</p>}{valid&&<p role="status">{t('validated')}</p>}
 <div className="flex flex-wrap gap-2"><button type="submit" className={buttonClass}>{t('validate')}</button><button type="button" disabled className={buttonClass}>{t('addRule')}</button><button type="button" className={buttonClass} onClick={()=>setConfirm(true)}>{t('cancel')}</button></div>
 {confirm&&<div role="group" className="space-y-2 rounded-lg border border-border p-3"><p>{t('confirmDiscard')}</p><button type="button" className={buttonClass} onClick={reset}>{t('discard')}</button> <button type="button" className={buttonClass} onClick={()=>setConfirm(false)}>{t('keepEditing')}</button></div>}
 </form>}</section>;
}
export function AdminAccommodationPropertiesPricingRulesView({request,snapshot,language='en'}:{request:AdminAccommodationPropertiesRequest;snapshot:AdminAccommodationPropertiesSnapshot;language?:AdminAccommodationPropertiesLanguage}){
 const result=validateAdminAccommodationPropertiesPresentation(request,snapshot,'detail');if(result.status!=='ready')return <AdminAccommodationPropertiesEmptyState state={result.status} language={language}/>;
 const record=result.snapshot.records[0];if(!record)return <AdminAccommodationPropertiesEmptyState state="empty" language={language}/>;
 return <PricingContent key={adminAccommodationPropertiesDraftKey(request,record)} record={record} language={language}/>;
}
