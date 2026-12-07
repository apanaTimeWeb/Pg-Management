import Link from 'next/link';
import type {ReactNode} from 'react';
import {SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES} from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/config/superadmin_properties_portfolio.url_config';
import { SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES } from '@/app/frontend_superadmin/superadmin_properties/properties_onboarding/config/superadmin_properties_onboarding.url_config';
export default function SuperadminPropertiesLayout({children}:{children:ReactNode}){return <section className="space-y-4"><nav aria-label="Property capabilities" className="flex flex-wrap gap-2 border-b border-border pb-2"><Link href={SUPERADMIN_PROPERTIES_PORTFOLIO_ROUTES.screen} className="min-h-11 rounded-md px-3 py-2 hover:bg-overlay">Property portfolio</Link><Link href={SUPERADMIN_PROPERTIES_ONBOARDING_ROUTES.root} className="min-h-11 rounded-md px-3 py-2 hover:bg-overlay">Onboard property</Link></nav>{children}</section>;}
