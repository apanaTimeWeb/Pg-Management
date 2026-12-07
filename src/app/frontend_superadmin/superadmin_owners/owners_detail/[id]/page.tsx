import { SuperadminOwnersDetailWorkspace } from '@/app/frontend_superadmin/superadmin_owners/owners_detail/components/SuperadminOwnersDetailWorkspace';

export default async function Owner360Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SuperadminOwnersDetailWorkspace key={id} id={id}/>;
}
