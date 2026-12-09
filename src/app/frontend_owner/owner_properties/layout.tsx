import type { ReactNode } from 'react';
import Link from 'next/link';
import { OWNER_PROPERTIES_DIRECTORY_URLS as directory } from '@/app/frontend_owner/owner_properties/properties_directory/config/owner_properties_directory.url_config';
import { OWNER_PROPERTIES_BUILDINGS_URLS as buildings } from '@/app/frontend_owner/owner_properties/properties_buildings/config/owner_properties_buildings.url_config';
import { OWNER_PROPERTIES_FLOORS_URLS as floors } from '@/app/frontend_owner/owner_properties/properties_floors/config/owner_properties_floors.url_config';
import { OWNER_PROPERTIES_INFORMATION_URLS as info } from '@/app/frontend_owner/owner_properties/properties_information/config/owner_properties_information.url_config';
export default function Layout({ children }: { children: ReactNode }) { return <div className="space-y-4"><nav aria-label="Properties" className="flex flex-wrap gap-2 border-b border-border pb-3">{[[directory.overview,'Overview'],[directory.page,'Directory'],[buildings.page,'Buildings'],[floors.page,'Floors'],[info.page,'PG Information']].map(([href,label])=><Link key={href} href={href} className="rounded-md px-4 py-2 text-text-primary hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-focus-ring">{label}</Link>)}</nav>{children}</div>; }
