'use client';
import { useId } from 'react';
import type { ReactNode } from 'react';
import type { AdminAccommodationPropertiesCreateDraft } from '../types/admin_accommodation_properties.types';
import type { AdminAccommodationPropertiesTranslate } from './AdminAccommodationPropertiesEmptyState';
export type AdminAccommodationPropertiesDraftChange = <K extends keyof AdminAccommodationPropertiesCreateDraft>(key: K, value: AdminAccommodationPropertiesCreateDraft[K]) => void;
export type AdminAccommodationPropertiesFieldsProps = {
  draft: AdminAccommodationPropertiesCreateDraft; change: AdminAccommodationPropertiesDraftChange;
  errors: Partial<Record<keyof AdminAccommodationPropertiesCreateDraft, string>>; t: AdminAccommodationPropertiesTranslate;
};
export const adminAccommodationPropertiesInputClass = 'min-h-10 w-full min-w-0 rounded-lg border border-border bg-input px-3 py-2 text-primary-text focus-visible:outline-2 focus-visible:outline-border-focus';
export function AdminAccommodationPropertiesField({ label, error, children }: { label: string; error?: string | undefined; children: (id: string, invalid: boolean, description: string | undefined) => ReactNode }) {
  const id = useId();
  return <div className="min-w-0 space-y-1"><label htmlFor={id} className="block text-sm font-medium text-primary-text">{label}</label>{children(id, Boolean(error), error ? `${id}-error` : undefined)}{error && <p id={`${id}-error`} className="text-sm text-danger">{error}</p>}</div>;
}
export function AdminAccommodationPropertiesCreateBasicInfo({draft,change,errors,t}:AdminAccommodationPropertiesFieldsProps) {
  return <section className="space-y-4"><h2 className="text-lg font-semibold">{t('Basic information','मूल जानकारी')}</h2>
    <div className="grid gap-4 sm:grid-cols-2">
      {([['name',t('Property name *','संपत्ति का नाम *')],['slug',t('URL slug','यूआरएल स्लग')],['code',t('Property code','संपत्ति कोड')]] as const).map(([key,label])=><AdminAccommodationPropertiesField key={key} label={label} error={errors[key]}>{(id,invalid,desc)=><input id={id} aria-invalid={invalid} aria-describedby={desc} className={adminAccommodationPropertiesInputClass} required={key==='name'} value={draft[key]??''} onChange={e=>key==='code'?change(key,e.target.value||null):change(key,e.target.value)}/>}</AdminAccommodationPropertiesField>)}
      <AdminAccommodationPropertiesField label={t('Property type *','संपत्ति का प्रकार *')} error={errors.type}>{(id,invalid,desc)=><select id={id} required aria-invalid={invalid} aria-describedby={desc} className={adminAccommodationPropertiesInputClass} value={draft.type} onChange={e=>{const value=e.target.value;if(value==='boys'||value==='girls'||value==='coed')change('type',value);}}><option value="boys">{t('Boys','लड़के')}</option><option value="girls">{t('Girls','लड़कियाँ')}</option><option value="coed">{t('Co-ed','सह-आवास')}</option></select>}</AdminAccommodationPropertiesField>
    </div>
    <button type="button" className="rounded-lg border border-border bg-input px-3 py-2" onClick={()=>change('slug',draft.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''))}>{t('Suggest URL slug','यूआरएल स्लग सुझाएँ')}</button>
    <p className="text-sm text-secondary">{t('Slug and property code uniqueness require server verification.','स्लग और संपत्ति कोड की विशिष्टता के लिए सर्वर सत्यापन आवश्यक है।')}</p>
    <AdminAccommodationPropertiesField label={t('Description','विवरण')} error={errors.description}>{(id,invalid,desc)=><textarea id={id} rows={3} aria-invalid={invalid} aria-describedby={desc} className={adminAccommodationPropertiesInputClass} value={draft.description} onChange={e=>change('description',e.target.value)}/>}</AdminAccommodationPropertiesField>
  </section>;
}
