// RESPONSIBILITY: Renders the not-found component.
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES } from '@/app/frontend_superadmin/superadmin_dashboard/dashboard_overview/config/superadmin_dashboard_overview.url_config';

export default function SuperAdminNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-8 text-center">
      <div className="w-20 h-20 bg-danger-bg rounded-full flex items-center justify-center mb-6 border border-danger">
        <ShieldAlert aria-hidden="true" className="w-10 h-10 text-danger" />
      </div>
      <h1 className="text-3xl font-bold text-text-primary mb-2">404 - Page Not Found</h1>
      <p className="text-text-secondary mb-8 max-w-md">
        The superadmin page you are looking for does not exist or has been moved.
      </p>
      <Link 
        href={SUPERADMIN_DASHBOARD_OVERVIEW_ROUTES.screen} 
        className="bg-primary-subtle text-text-primary border border-border inline-flex min-h-[44px] items-center justify-center px-6 py-2.5 rounded-md font-medium hover:bg-overlay focus-visible:ring-2 focus-visible:ring-border-focus motion-safe:transition-colors"
      >
        Return to Dashboard
      </Link>
    </div>
  );
}
