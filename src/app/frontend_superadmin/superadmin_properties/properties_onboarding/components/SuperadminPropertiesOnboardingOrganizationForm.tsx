'use client';
import { useId } from 'react';
import type { UseFormRegister } from 'react-hook-form';
import type { SuperadminPropertiesOnboardingOrganizationDraft as Draft } from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/types/superadmin_properties_onboarding.types';

const fields: {key:keyof Draft; label:string; placeholder?:string}[] = [
  {key:'name',label:'PG Name',placeholder:'e.g. Royal Residency'},
  {key:'code',label:'PG Code (Auto/Manual)',placeholder:'e.g. PG-007'},
  {key:'license',label:'Registration / License Number',placeholder:'Enter reg number if available'},
  {key:'address',label:'Complete Address',placeholder:'Full address line'},
  {key:'city',label:'City'},
  {key:'state',label:'State'},
];

export function SuperadminPropertiesOnboardingOrganizationForm({draft,register,nameError,onNext,formId}:{draft:Draft;register:UseFormRegister<Draft>;nameError:string|null;onNext:()=>Promise<void>;formId:string}) {
  const id = useId();
  const inputClass = 'w-full p-3 rounded-xl bg-card border border-border text-text-primary';
  return <form id={formId} noValidate onSubmit={event=>{event.preventDefault();void onNext();}}>
    <h3 className="font-bold text-lg text-text-primary mb-4">Organization Information</h3>
    <div className="flex flex-col gap-6">
      {fields.map(field => {
        const fieldId = id+'-'+field.key;
        const isName = field.key==='name';
        return <div key={field.key} className="space-y-2">
          <label htmlFor={fieldId} className="text-xs font-bold text-text-secondary">{field.label}{isName?' *':''}</label>
          {field.key==='address'
            ? <textarea {...register(field.key)} id={fieldId} defaultValue={draft[field.key]} rows={3} className={inputClass} placeholder={field.placeholder}/>
            : <input {...register(field.key)} id={fieldId} defaultValue={draft[field.key]} required={isName} aria-invalid={isName&&Boolean(nameError)} aria-describedby={isName&&nameError?id+'-name-error':undefined} type="text" className={inputClass} placeholder={field.placeholder}/>}
          {isName&&nameError&&<p id={id+'-name-error'} role="alert" className="text-sm text-danger">{nameError}</p>}
        </div>;
      })}
    </div>
  </form>;
}
