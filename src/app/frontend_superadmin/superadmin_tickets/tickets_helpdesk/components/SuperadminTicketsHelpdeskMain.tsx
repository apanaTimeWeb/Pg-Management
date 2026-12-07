'use client';

import React, { useEffect, useState } from 'react';
import { Ticket, Search, Filter, Plus, MessageSquare, Paperclip, MoreVertical, AlertCircle, CheckCircle, Clock, User, Send, ArrowRightCircle } from 'lucide-react';

import { SuperadminTicketsHelpdeskPreviewDetail } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/components/SuperadminTicketsHelpdeskPreviewDetail';
import type { SuperadminTicketsHelpdeskPreviewInput, SuperadminTicketsHelpdeskPreviewRecord } from '@/app/frontend_superadmin/superadmin_tickets/tickets_helpdesk/contracts/host-stubs';

export function SuperadminTicketsHelpdeskMain(input: SuperadminTicketsHelpdeskPreviewInput = {}) {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  const stats = input.stats ?? [
    { label: 'Open Tickets', value: '24', color: 'text-danger', bg: 'bg-danger-bg' },
    { label: 'Assigned', value: '12', color: 'text-info', bg: 'bg-info-bg' },
    { label: 'In Progress', value: '8', color: 'text-warning', bg: 'bg-warning-bg' },
    { label: 'Resolved (Today)', value: '15', color: 'text-success', bg: 'bg-success-bg' },
  ];

  const tickets = input.tickets ?? [
    { id: 'TKT-1042', subject: 'Payment Gateway Integration Failed', category: 'Payment', priority: 'High', status: 'Open', user: 'Rahul Sharma (Owner)', date: '10 mins ago' },
    { id: 'TKT-1041', subject: 'Unable to login to Dashboard', category: 'Login', priority: 'Critical', status: 'Assigned', user: 'Neha Verma (Student)', date: '1 hour ago' },
    { id: 'TKT-1040', subject: 'Data sync issue with App', category: 'Technical Issue', priority: 'Medium', status: 'In Progress', user: 'Vikas Kumar (Manager)', date: '3 hours ago' },
    { id: 'TKT-1039', subject: 'PG Setup Approval Pending', category: 'PG Setup', priority: 'Low', status: 'Waiting for User', user: 'Amit Singh (Owner)', date: '1 day ago' },
    { id: 'TKT-1038', subject: 'Bug in Subscription Renewal', category: 'Bug', priority: 'High', status: 'Resolved', user: 'System Alert', date: '2 days ago' },
  ];

  const selectedTicket = tickets.find(ticket => ticket.id === selectedTicketId) ?? null;
  useEffect(() => { if (selectedTicketId !== null && !selectedTicket) setSelectedTicketId(null); }, [selectedTicketId, selectedTicket]);
  const query = search.trim().toLowerCase();
  const visibleTickets = tickets.filter(ticket =>
    (activeTab === 'all' || ticket.status.toLowerCase() === activeTab) &&
    [ticket.id, ticket.subject, ticket.category, ticket.user].some(value => value.toLowerCase().includes(query))
  );
  return (
    <div className="w-full h-full space-y-6 pb-20">
      
      <p role="status" className="rounded-lg border border-border bg-card p-3 text-sm text-text-secondary">Demonstration tickets only. Creation, replies, escalation, resolution, attachments and other live changes require a verified service.</p>
      {/* Header Banner */}
      <div className="bg-card border border-border text-text-primary rounded-3xl p-8 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-12 motion-safe:transition-transform motion-safe:duration-xslow">
          <Ticket className="w-40 h-40" />
        </div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
              <Ticket className="w-8 h-8" /> Support & Helpdesk
            </h1>
            <p className="text-text-secondary font-medium max-w-xl">
              Manage platform issues, communicate with users, and track ticket lifecycles efficiently.
            </p>
          </div>
          <button type="button" disabled aria-disabled="true" className="bg-card text-text-primary border border-border px-6 py-3 rounded-xl font-bold shadow-md hover:bg-overlay motion-safe:transition-colors flex items-center gap-2 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed">
            <Plus className="w-5 h-5" /> Create Ticket
          </button>
        </div>
      </div>

      {!selectedTicket ? (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.length === 0 && <p role="status" className="col-span-full rounded-xl border border-border p-5 text-text-secondary">No ticket metrics available.</p>}
            {stats.map((stat, i) => (
              <div key={i} className={`p-5 rounded-2xl border border-border/50 bg-bg-page flex items-center justify-between hover:border-border motion-safe:transition-colors`}>
                <div>
                  <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-1">{stat.label}</p>
                  <h3 className={`text-2xl font-black ${stat.color}`}>{stat.value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                  <Ticket className="w-6 h-6" />
                </div>
              </div>
            ))}
          </div>

          {/* Ticket List Area */}
          <div className="bg-card border border-border/50 rounded-3xl shadow-sm overflow-hidden motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-xslow">
            <div className="p-6 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex gap-2 bg-bg-page p-1 rounded-xl border border-border/50">
                {['All', 'Open', 'In Progress', 'Resolved'].map((tab) => (
                  <button key={tab} type="button" aria-pressed={activeTab === tab.toLowerCase()} onClick={() => setActiveTab(tab.toLowerCase())} className={`px-4 py-1.5 rounded-lg text-sm font-bold motion-safe:transition-colors ${activeTab === tab.toLowerCase() ? 'bg-card shadow-sm text-theme-primary border border-border/50' : 'text-secondary hover:text-primary'}`}>
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" aria-label="Search sample tickets" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search tickets..." className="pl-9 pr-4 py-2 bg-bg-page border border-border/50 rounded-xl text-sm focus:ring-2 focus:ring-theme-primary font-medium" />
                </div>
                <button type="button" disabled aria-disabled="true" aria-label="Filter unavailable in preview" className="p-2 border border-border/50 bg-bg-page rounded-xl text-secondary hover:text-primary motion-safe:transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-bg-page/50 border-b border-border/50">
                    <th scope="col" className="py-4 px-6 text-xs font-bold text-secondary uppercase tracking-wider">Ticket Details</th>
                    <th scope="col" className="py-4 px-6 text-xs font-bold text-secondary uppercase tracking-wider">Category & Priority</th>
                    <th scope="col" className="py-4 px-6 text-xs font-bold text-secondary uppercase tracking-wider">Status</th>
                    <th scope="col" className="py-4 px-6 text-xs font-bold text-secondary uppercase tracking-wider text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {visibleTickets.length === 0 && <tr><td colSpan={4} className="p-6 text-center text-secondary">No matching sample tickets.</td></tr>}
                  {visibleTickets.map(tkt => (
                    <tr key={tkt.id} className="hover:bg-bg-page/50 motion-safe:transition-colors cursor-pointer group" onClick={() => setSelectedTicketId(tkt.id)}>
                      <td className="py-4 px-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-primary group-hover:text-theme-primary motion-safe:transition-colors">{tkt.subject}</span>
                          <span className="text-xs text-secondary font-medium mt-1">{tkt.id} • {tkt.user} • {tkt.date}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex flex-col gap-1.5 items-start">
                          <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded text-[10px] font-bold uppercase">{tkt.category}</span>
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${tkt.priority === 'Critical' ? 'bg-danger-bg text-danger' : tkt.priority === 'High' ? 'bg-warning-bg text-warning-fg' : 'bg-info-bg text-info'}`}>{tkt.priority}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="flex items-center gap-1.5 text-xs font-bold">
                          {tkt.status === 'Open' && <AlertCircle className="w-4 h-4 text-danger" />}
                          {tkt.status === 'Assigned' && <User className="w-4 h-4 text-info" />}
                          {tkt.status === 'In Progress' && <Clock className="w-4 h-4 text-warning" />}
                          {tkt.status === 'Waiting for User' && <MessageSquare className="w-4 h-4 text-purple" />}
                          {tkt.status === 'Resolved' && <CheckCircle className="w-4 h-4 text-success" />}
                          {tkt.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button type="button" onClick={() => setSelectedTicketId(tkt.id)} aria-label={`View ${tkt.id}`} className="text-theme-primary font-bold text-sm hover:underline">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <SuperadminTicketsHelpdeskPreviewDetail key={selectedTicket.id} selectedTicket={selectedTicket} onBack={() => setSelectedTicketId(null)} showSourceThread={input.tickets === undefined && selectedTicket.id === 'TKT-1042'}/>
      )}

    </div>
  );
}
