'use client';
import { AdminAccommodationPropertiesField, adminAccommodationPropertiesInputClass } from './AdminAccommodationPropertiesCreateBasicInfo';
import type { AdminAccommodationPropertiesFieldsProps } from './AdminAccommodationPropertiesCreateBasicInfo';
export function AdminAccommodationPropertiesCreateLocation({draft,change,errors,t}:AdminAccommodationPropertiesFieldsProps) {
  const fields = [
    ['address',t('Complete address *','पूरा पता *')],['city',t('City *','शहर *')],['pincode',t('Pincode *','पिनकोड *')],['landmark',t('Landmark','पहचान स्थल')],['contactName',t('Contact name','संपर्क नाम')],['contactPhone',t('Contact phone','संपर्क फ़ोन')],
    ['state',t('State','राज्य')],['officialEmail',t('Official email','आधिकारिक ईमेल')],['supportContact',t('Support contact','सहायता संपर्क')],['website',t('Website URL','वेबसाइट यूआरएल')],['mapsUrl',t('Maps URL','मानचित्र यूआरएल')],
  ] as const;
  return <section className="space-y-4"><h2 className="text-lg font-semibold">{t('Location and contact','स्थान और संपर्क')}</h2><div className="grid gap-4 sm:grid-cols-2">
    {fields.map(([key,label])=><AdminAccommodationPropertiesField key={key} label={label} error={errors[key]}>{(id,invalid,desc)=><input id={id} required={key==='address'||key==='city'||key==='pincode'} type={key==='officialEmail'?'email':key==='website'||key==='mapsUrl'?'url':key==='contactPhone'||key==='supportContact'?'tel':'text'} aria-invalid={invalid} aria-describedby={desc} className={adminAccommodationPropertiesInputClass} value={draft[key]??''} onChange={e=>{const v=e.target.value;if(key==='state'||key==='officialEmail'||key==='supportContact'||key==='website'||key==='mapsUrl')change(key,v||null);else change(key,v);}}/>}</AdminAccommodationPropertiesField>)}
  </div></section>;
}
