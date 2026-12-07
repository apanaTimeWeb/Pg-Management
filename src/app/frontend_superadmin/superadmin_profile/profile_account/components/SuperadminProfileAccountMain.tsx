'use client';
import {useEffect,useState} from 'react';
import {getSession} from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminSession';
import {SuperadminProfileMain} from '@/app/frontend_superadmin/superadmin_profile/profile_account/components/SuperadminProfileMain';
// Host session boundary. Inject only presentation fields, not the entire legacy session.
export function SuperadminProfileAccountMain(){const [session,setSession]=useState<{name?:string;email?:string}|null>(null);useEffect(()=>{const current=getSession();setSession(current?.role==='superadmin'?{name:current.name,email:current.email}:null)},[]);return <SuperadminProfileMain session={session}/>;}
