import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SUPERADMIN_OWNERS_DETAIL_ROUTES } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/config/superadmin_owners_detail.url_config';
import { SuperadminOwnersDetailWorkspace } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/components/SuperadminOwnersDetailWorkspace';

export default async function Owner360Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SuperadminOwnersDetailWorkspace key={id} id={id} backLink={<Link aria-label="Back to owners" href={SUPERADMIN_OWNERS_DETAIL_ROUTES.back} className="p-2 hover:bg-card rounded-[var(--radius-md,8px)] motion-safe:transition-colors border border-transparent hover:border"><ArrowLeft className="w-5 h-5 text-secondary"/></Link>}/>;
}
