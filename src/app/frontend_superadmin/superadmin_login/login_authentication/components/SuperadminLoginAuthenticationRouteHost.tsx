'use client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authApi } from '@/app/frontend_superadmin/superadmin_login/login_authentication/api/superadmin_login_authentication.api';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { SuperadminLoginAuthenticationMain } from '@/app/frontend_superadmin/superadmin_login/login_authentication/components/SuperadminLoginAuthenticationMain';
import type { SuperadminLoginAuthenticationNavigation } from '@/app/frontend_superadmin/superadmin_login/login_authentication/contracts/SuperadminLoginAuthenticationNavigation';

// Preserves the existing local demonstration only; never represents server auth.
export function SuperadminLoginAuthenticationRouteHost({ navigation }: { navigation: SuperadminLoginAuthenticationNavigation }) {
  const router = useRouter();
  return <SuperadminLoginAuthenticationMain navigation={navigation} signIn={({ email, password }) => {
    authApi.login({ email, password, expectedRole: 'superadmin' });
  }} onNavigate={href => router.push(href)} themeToggle={<ThemeToggle/>} homeLink={<Link href="/" className="font-bold text-2xl tracking-tight text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><span className="text-text-primary">Smart</span>PG</Link>}/>;
}
