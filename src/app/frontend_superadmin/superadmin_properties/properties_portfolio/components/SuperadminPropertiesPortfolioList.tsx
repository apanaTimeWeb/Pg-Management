'use client';
import { Building2, UserCheck, ShieldAlert, History, Plus, Search, Filter, Eye, MoreVertical, ArrowRightLeft, CheckCircle, XCircle, FileText, Edit, Package, Trash2 } from 'lucide-react';
import { superadminPropertiesPortfolioOccupancyPercent } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/utils/superadmin_properties_portfolio_occupancy.utils';
import { maskSuperadminPropertiesPortfolioPhone } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/utils/superadmin_properties_portfolio_contact.utils';
import type { SuperadminPropertiesPortfolioListProps } from '@/app/frontend_superadmin/superadmin_properties/properties_portfolio/types/superadmin_properties_portfolio_preview.types';
export function SuperadminPropertiesPortfolioList({ activeTab, setActiveTab, openOnboarding, search, setSearch, filteredPGs, setSelectedPG }: SuperadminPropertiesPortfolioListProps) {
  const tabs = [
    { id: 'all', label: 'All PGs (Active)', icon: Building2, color: 'text-info', bg: 'bg-info-bg' },
    { id: 'pending', label: 'Pending PGs', icon: UserCheck, color: 'text-warning', bg: 'bg-warning-bg' },
    { id: 'suspended', label: 'Suspended / Expired', icon: ShieldAlert, color: 'text-danger', bg: 'bg-danger-bg' },
    { id: 'archived', label: 'Archived PGs', icon: History, color: 'text-text-secondary', bg: 'bg-page' },
    { id: 'add', label: 'Add New PG', icon: Plus, color: 'text-success', bg: 'bg-success-bg' },
  ] as const;
  return (
              <div className="flex flex-col space-y-6">
        
        {/* Top Navigation Tabs */}
        <div className="bg-card border border-border rounded-3xl p-2 shadow-sm flex items-center overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button" aria-pressed={activeTab === tab.id}
              onClick={() => tab.id === 'add' ? openOnboarding() : setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold motion-safe:transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-primary-subtle text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:bg-page hover:text-primary'
              }`}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === tab.id ? tab.bg : 'bg-transparent'}`}>
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-text-primary' : tab.color}`} />
              </div>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="w-full flex-1 bg-card border border-border rounded-3xl shadow-sm flex flex-col min-h-[700px] overflow-hidden motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-8 motion-safe:duration-xslow relative">
            <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-page">
              <div className="flex items-center gap-3">
                 <h2 className="text-xl font-black text-text-primary capitalize">{activeTab === 'all' ? 'All PGs' : activeTab}</h2>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="search" aria-label="Search properties" value={search} onChange={event=>setSearch(event.target.value)} placeholder="Search PG name, code, owner, city..." className="pl-9 pr-4 py-2 w-72 bg-card border border-border rounded-xl text-sm focus:ring-2 focus:ring-border-focus font-medium focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" />
                </div>
                <button disabled type="button" className="p-2 border border-border bg-card rounded-xl text-text-secondary hover:text-text-primary motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Advanced Filter" aria-label="Advanced Filter"><Filter className="w-4 h-4"  aria-hidden="true"/></button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4">
              <table aria-label="Property portfolio preview" className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-page border-b border-border">
                    <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">PG Information</th>
                    <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Owner Details</th>
                    <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Occupancy</th>
                    <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-center">Status & Plan</th>
                    <th scope="col" className="py-3 px-4 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Manage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredPGs.length === 0 && <tr><td colSpan={5} className="p-6 text-center text-text-secondary">No matching sample properties.</td></tr>}
                  {filteredPGs.map((pg) => {
                    const occupancy=superadminPropertiesPortfolioOccupancyPercent(pg.occupiedBeds,pg.totalBeds);
                    return (
                    <tr key={pg.id} className="hover:bg-page motion-safe:transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                            pg.type === 'Boys' ? 'bg-info-bg text-info' : 
                            pg.type === 'Girls' ? 'bg-primary-subtle text-text-primary' : 'bg-purple-bg text-purple'
                          }`}>
                            <Building2 className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-bold text-primary">{pg.name}</div>
                            <div className="text-xs text-text-secondary font-medium">{pg.id} • {pg.city} ({pg.type})</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-bold text-primary">{pg.owner}</div>
                        <div className="text-xs text-text-secondary font-medium">{maskSuperadminPropertiesPortfolioPhone(pg.mobile)}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                           <div className="w-24 h-2 bg-page rounded-full overflow-hidden border border-border">
                              <div className="h-full bg-primary" style={{width: `${occupancy ?? 0}%`}}></div>
                           </div>
                           <span className="text-xs font-bold text-primary">{occupancy === null ? 'Occupancy unavailable' : `${pg.occupiedBeds}/${pg.totalBeds}`}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold mb-1 block w-fit mx-auto ${
                          pg.status === 'Active' ? 'bg-success-bg text-success' : 
                          pg.status === 'Pending' ? 'bg-warning-bg text-text-primary' : 
                          pg.status === 'Archived' ? 'bg-page text-text-secondary' : 'bg-danger-bg text-danger'
                        }`}>
                          {pg.status}
                        </span>
                        <div className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">{pg.plan} Plan</div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button type="button" aria-label={`View property ${pg.name}`} onClick={() => setSelectedPG(pg)} className="min-h-[44px] min-w-[44px] p-1.5 text-text-primary hover:bg-primary-subtle rounded-lg motion-safe:transition-colors tooltip focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" title="Open PG Details Dashboard"><Eye className="w-4 h-4" /></button>
                          <div className="relative group/menu">
                            <button disabled type="button" title="Unavailable: verified service or workflow required" className="p-1.5 text-text-secondary hover:bg-page rounded-lg motion-safe:transition-colors focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page" aria-label="Unavailable: verified service or workflow required"><MoreVertical className="w-4 h-4"  aria-hidden="true"/></button>
                            <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-xl shadow-xl opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible motion-safe:transition-all z-50">
                              <div className="p-2 space-y-1 text-left">
                                <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><ArrowRightLeft className="w-4 h-4 text-info"/> Login as Admin</button>
                                {activeTab === 'pending' && (
                                  <>
                                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><CheckCircle className="w-4 h-4 text-success"/> Approve Registration</button>
                                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><XCircle className="w-4 h-4 text-danger"/> Reject</button>
                                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><FileText className="w-4 h-4 text-warning"/> Request Correction</button>
                                  </>
                                )}
                                {(activeTab === 'all' || activeTab === 'suspended') && (
                                  <>
                                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Edit className="w-4 h-4 text-info"/> Edit PG Config</button>
                                    {pg.status !== 'Active' && <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><CheckCircle className="w-4 h-4 text-success"/> Unsuspend / Activate</button>}
                                    {pg.status === 'Active' && <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><ShieldAlert className="w-4 h-4 text-danger"/> Suspend PG</button>}
                                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Package className="w-4 h-4 text-purple"/> View Subscription</button>
                                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><History className="w-4 h-4 text-text-secondary"/> Archive PG</button>
                                  </>
                                )}
                                {activeTab === 'archived' && (
                                   <>
                                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-text-primary hover:bg-page rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><History className="w-4 h-4 text-info"/> Restore PG</button>
                                    <div className="h-px w-full bg-border my-1"></div>
                                    <button disabled type="button" title="Unavailable: verified service or workflow required" className="w-full text-left px-3 py-2 text-sm font-bold text-danger hover:bg-danger-bg rounded-lg flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-page"><Trash2 className="w-4 h-4 text-danger"/> Permanent Delete</button>
                                   </>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ); })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
  );
}
