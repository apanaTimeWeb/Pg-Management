'use client';
import { AdminAccommodationPropertiesEmptyState } from './components/AdminAccommodationPropertiesEmptyState';
import type { AdminAccommodationPropertiesLanguage } from './components/AdminAccommodationPropertiesEmptyState';
/** Host locale is not yet wired; explicit preview language is supported, default English. No raw error output. */
export function AdminAccommodationPropertiesErrorContent({reset,language='en'}:{reset:()=>void;language?:AdminAccommodationPropertiesLanguage}){return <AdminAccommodationPropertiesEmptyState state="error" language={language} onRetry={reset}/>;}
export default function ErrorBoundary({reset}:{error:Error;reset:()=>void}){return <AdminAccommodationPropertiesErrorContent reset={reset}/>;}
