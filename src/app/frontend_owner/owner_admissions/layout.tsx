import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_ADMISSIONS_APPLICATIONS_URLS as routes } from '@/app/frontend_owner/owner_admissions/admissions_applications/config/owner_admissions_applications.url_config';
export default function Layout({ children }: { children: ReactNode }) { return <div className="space-y-4"><nav aria-label="Admissions" className="flex flex-wrap gap-2 border-b border-border pb-3">{[[routes.page,'Applications'],[routes.verification,'Verification'],[routes.approved,'Approved'],[routes.rejected,'Rejected']].map(([href,label])=><Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus-ring">{label}</Link>)}</nav>{children}</div>; }
