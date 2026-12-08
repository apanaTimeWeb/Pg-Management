import { AdminAccommodationPropertiesEmptyState } from './components/AdminAccommodationPropertiesEmptyState';
import type { AdminAccommodationPropertiesLanguage } from './components/AdminAccommodationPropertiesEmptyState';
export function AdminAccommodationPropertiesLoadingContent({language='en'}:{language?:AdminAccommodationPropertiesLanguage}){return <AdminAccommodationPropertiesEmptyState state="loading" language={language}/>;}
export default function Loading(){return <AdminAccommodationPropertiesLoadingContent/>;}
