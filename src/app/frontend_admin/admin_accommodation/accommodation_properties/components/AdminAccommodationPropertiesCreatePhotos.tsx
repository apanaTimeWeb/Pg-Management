'use client';
import { AdminAccommodationPropertiesField, adminAccommodationPropertiesInputClass } from './AdminAccommodationPropertiesCreateBasicInfo';
import type { AdminAccommodationPropertiesFieldsProps } from './AdminAccommodationPropertiesCreateBasicInfo';
export function AdminAccommodationPropertiesCreatePhotos({draft,change,errors,t,rawPhotos,onRawPhotos}:AdminAccommodationPropertiesFieldsProps & {rawPhotos:string;onRawPhotos:(value:string)=>void}) {
 return <section className="space-y-4"><h2 className="text-lg font-semibold">{t('Property photos and logo','संपत्ति फ़ोटो और लोगो')}</h2>
 <AdminAccommodationPropertiesField label={t('Photo URLs (comma separated)','फ़ोटो यूआरएल (अल्पविराम से अलग)')} error={errors.photos}>{(id,invalid,desc)=><textarea id={id} rows={4} aria-invalid={invalid} aria-describedby={desc} className={adminAccommodationPropertiesInputClass} value={rawPhotos} onChange={e=>{const value=e.target.value;onRawPhotos(value);change('photos',value.split(',').map(s=>s.trim()).filter(Boolean));}}/>}</AdminAccommodationPropertiesField>
 <p className="text-sm text-secondary">{t('URLs entered','दर्ज यूआरएल')}: {draft.photos.length}. {t('Images are not fetched or uploaded in this draft.','इस ड्राफ़्ट में चित्र प्राप्त या अपलोड नहीं होते।')}</p>
 <div className="flex flex-wrap gap-2"><button type="button" disabled className="rounded-lg border border-border bg-input px-3 py-2">{t('Upload photos','फ़ोटो अपलोड करें')}</button><button type="button" disabled className="rounded-lg border border-border bg-input px-3 py-2">{t('Upload property logo','संपत्ति लोगो अपलोड करें')}</button></div>
 </section>;
}
