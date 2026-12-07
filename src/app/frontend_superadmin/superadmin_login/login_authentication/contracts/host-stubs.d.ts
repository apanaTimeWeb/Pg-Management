// Actual presentation dependencies; not a production authentication/session contract.
import type { ReactNode } from 'react';
import type { SuperadminLoginAuthenticationNavigation } from '@/app/frontend_superadmin/superadmin_login/login_authentication/contracts/SuperadminLoginAuthenticationNavigation';
export interface SuperadminLoginAuthenticationHostInput {
  navigation: SuperadminLoginAuthenticationNavigation;
  signIn: (credentials: { email: string; password: string }) => void;
  onNavigate: (href: string) => void;
  themeToggle: ReactNode;
  // Optional host-owned home navigation control; preview fallback is a native link.
  homeLink?: ReactNode;
}
