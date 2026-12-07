'use client';
import { useRouter } from 'next/navigation';
import { authApi } from '@/app/frontend_superadmin/superadmin_login/login_authentication/api/superadmin_login_authentication.api';
import { setSession } from '@/app/frontend_superadmin/superadmin_login/login_authentication/utils/SuperadminLoginAuthenticationSession';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import '@/app/homepage.css';
import { SuperadminLoginAuthenticationMain } from '@/app/frontend_superadmin/superadmin_login/login_authentication/components/SuperadminLoginAuthenticationMain';
import type { SuperadminLoginAuthenticationNavigation } from '@/app/frontend_superadmin/superadmin_login/login_authentication/contracts/SuperadminLoginAuthenticationNavigation';

// Preserves the existing local demonstration only; never represents server auth.
export function SuperadminLoginAuthenticationRouteHost({ navigation }: { navigation: SuperadminLoginAuthenticationNavigation }) {
  const router = useRouter();
  return <SuperadminLoginAuthenticationMain navigation={navigation} signIn={({ email, password }) => {
    const user = authApi.login({ email, password, expectedRole: 'superadmin' });
    setSession(user);
  }} onNavigate={href => router.push(href)} themeToggle={<ThemeToggle/>}/>;
}
