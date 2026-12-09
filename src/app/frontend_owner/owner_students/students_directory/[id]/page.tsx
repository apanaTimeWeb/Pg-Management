import { OwnerStudentsDirectoryDetailsMain } from '@/app/frontend_owner/owner_students/students_directory/components/OwnerStudentsDirectoryDetailsMain';
export default function Page({ params }: { params: Promise<{ id: string }> }) { return <OwnerStudentsDirectoryDetailsMain params={params} />; }
