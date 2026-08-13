import { Icon } from '@iconify/react';
import { useState } from 'react';
import { InsurancePlan, Lead, LeadStatus, User, UserRole } from '../../types';

interface LeadManagementProps {
  leads: Lead[];
  plans: InsurancePlan[];
  users: User[];
  activeRole?: UserRole;
  onUpdateLeadStatus: (leadId: string, status: LeadStatus) => void;
  onAssignAdvisor: (leadId: string, advisorId: string) => void;
  onDeleteLead: (leadId: string) => void;
  onOpenQuote: () => void;
}

const STATUS_OPTIONS: LeadStatus[] = ['New', 'Contacted', 'Quote Sent', 'Underwriting', 'Enrolled', 'Closed Lost'];

const STATUS_STYLES: Record<LeadStatus, { bg: string; text: string; dot: string }> = {
  'New': { bg: 'bg-sky-50 text-sky-700 border-sky-200', text: 'text-sky-700', dot: 'bg-sky-500' },
  'Contacted': { bg: 'bg-indigo-50 text-indigo-700 border-indigo-200', text: 'text-indigo-700', dot: 'bg-indigo-500' },
  'Quote Sent': { bg: 'bg-purple-50 text-purple-700 border-purple-200', text: 'text-purple-700', dot: 'bg-purple-500' },
  'Underwriting': { bg: 'bg-amber-50 text-amber-800 border-amber-200', text: 'text-amber-800', dot: 'bg-amber-500' },
  'Enrolled': { bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  'Closed Lost': { bg: 'bg-rose-50 text-rose-700 border-rose-200', text: 'text-rose-700', dot: 'bg-rose-500' },
};

export function LeadManagement({
  leads, plans, users, activeRole = 'Admin', onUpdateLeadStatus, onAssignAdvisor, onDeleteLead: _onDeleteLead, onOpenQuote: _onOpenQuote
}: LeadManagementProps) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | LeadStatus>('all');

  const advisors = users.filter(u => u.role === 'Advisor');

  const filtered = leads.filter(l => {
    const matchSearch = l.fullName.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || l.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const getPlanName = (planId?: string) => plans.find(p => p.id === planId)?.name || 'Custom Plan';

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getRecommendedPlan = (lead: Lead) => {
    const eligible = plans.filter(p => 
      lead.age >= p.minAge && 
      lead.age <= p.maxAge && 
      lead.desiredCoverage <= p.maxCoverage
    );
    if (eligible.length > 0) {
      return eligible.sort((a, b) => a.monthlyPremium - b.monthlyPremium)[0];
    }
    return null;
  };

  return (
    <div className="p-6 md:p-10 max-w-[1280px] mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-trust-blue-deep">
              {activeRole === 'Admin' ? 'Leads Audit' : 'Lead Management'}
            </h2>
          </div>
          <p className="text-sm text-on-surface-variant mt-1">
            {activeRole === 'Admin' 
              ? 'Real-time sales pipeline audit and advisor lead assignment.'
              : 'Real-time pipeline tracking and client quote management.'}
          </p>
        </div>

        {/* Toolbar Controls */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 sm:flex-initial sm:w-64">
            <Icon icon="material-symbols:search" className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by client or email..."
              className="w-full pl-9 pr-3 py-2 bg-surface-container-lowest border border-outline-variant/60 rounded-lg text-xs md:text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all shadow-2xs"
            />
          </div>

          {/* Filter Status */}
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as any)}
            className="px-3 py-2 bg-surface-container-lowest border border-outline-variant/60 rounded-lg text-xs md:text-sm text-on-surface-variant focus:border-primary focus:outline-none cursor-pointer shadow-2xs font-medium"
          >
            <option value="all">All Statuses</option>
            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Lead Table Container */}
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto custom-scroll">
          <table className="w-full text-left border-collapse min-w-[1080px]">
            <thead>
              <tr className="bg-surface-gray/70 border-b border-outline-variant/40">
                <th className="py-3.5 px-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-[240px]">Applicant & Contact</th>
                <th className="py-3.5 px-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-[240px]">Plan Interest & Match</th>
                <th className="py-3.5 px-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-[110px]">Date</th>
                <th className="py-3.5 px-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-[160px]">Pipeline Stage</th>
                <th className="py-3.5 px-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-[190px]">Assigned Advisor</th>
                <th className="py-3.5 px-5 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider whitespace-nowrap text-right w-[140px]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-on-surface-variant text-sm">
                    <Icon icon="material-symbols:search-off" className="text-4xl block mb-2 opacity-30 mx-auto" />
                    No leads found matching your criteria.
                  </td>
                </tr>
              ) : (
                filtered.map(lead => {
                  const style = STATUS_STYLES[lead.status] || STATUS_STYLES['New'];
                  const rec = getRecommendedPlan(lead);

                  return (
                    <tr key={lead.id} className="hover:bg-surface-gray/30 transition-colors group">
                      {/* Name & Contact */}
                      <td className="py-4 px-5 align-top">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-sm text-trust-blue-deep">{lead.fullName}</span>
                          {lead.status === 'New' && (
                            <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-800 border border-amber-500/30 whitespace-nowrap">
                              New Intake
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-on-surface-variant font-mono truncate max-w-[210px]" title={lead.email}>{lead.email}</div>
                        <div className="text-xs text-on-surface-variant mt-0.5">{lead.phone}</div>
                      </td>

                      {/* Plan Interest */}
                      <td className="py-4 px-5 align-top">
                        <div className="font-semibold text-on-surface">{getPlanName(lead.interestedPlanId)}</div>
                        <div className="text-xs text-on-surface-variant my-1">
                          Age {lead.age} · ${(lead.desiredCoverage / 1000).toFixed(0)}k coverage
                        </div>
                        {(() => {
                          const isDirectMatch = rec && (rec.id === lead.interestedPlanId || getPlanName(lead.interestedPlanId).includes(rec.name));
                          if (isDirectMatch) {
                            return (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/70 whitespace-nowrap">
                                <Icon icon="material-symbols:check-circle" className="text-[12px] text-emerald-600" /> Eligible Match
                              </span>
                            );
                          } else if (rec) {
                            return (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200/70 whitespace-nowrap">
                                <Icon icon="material-symbols:auto-awesome" className="text-[12px] text-sky-600" /> Rec: {rec.name}
                              </span>
                            );
                          }
                          return (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200/70 whitespace-nowrap">
                              <Icon icon="material-symbols:warning" className="text-[12px] text-rose-600" /> Out of Range
                            </span>
                          );
                        })()}
                      </td>

                      {/* Date */}
                      <td className="py-4 px-5 align-top text-xs text-on-surface-variant whitespace-nowrap">
                        {formatDate(lead.createdAt)}
                      </td>

                      {/* Status Column */}
                      <td className="py-4 px-5 align-top w-[160px]">
                        {activeRole === 'Admin' ? (
                          <div className={`w-full text-center text-xs font-semibold px-3 py-1.5 rounded-lg border shadow-2xs ${style.bg} ${style.text}`}>
                            {lead.status}
                          </div>
                        ) : (
                          <select
                            value={lead.status}
                            onChange={e => onUpdateLeadStatus(lead.id, e.target.value as LeadStatus)}
                            className={`w-full text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer focus:outline-none border shadow-2xs transition-all ${style.bg} ${style.text}`}
                          >
                            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        )}
                      </td>

                      {/* Assigned Advisor Column (Real-time update for both Admin and Advisor!) */}
                      <td className="py-4 px-5 align-top w-[190px]">
                        <select
                          value={lead.assignedAdvisorId}
                          onChange={e => onAssignAdvisor(lead.id, e.target.value)}
                          className="w-full text-xs py-1.5 px-3 border border-outline-variant/60 bg-surface-container-lowest rounded-lg focus:border-primary focus:outline-none cursor-pointer font-medium text-on-surface shadow-2xs"
                        >
                          <option value="">Unassigned</option>
                          {advisors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                        </select>
                      </td>

                      {/* Actions Column */}
                      <td className="py-4 px-5 align-top text-right whitespace-nowrap w-[140px]">
                        {activeRole === 'Admin' ? (
                          <span className="text-xs text-on-surface-variant/60 font-medium">
                            —
                          </span>
                        ) : (
                          <div className="flex items-center justify-end gap-2">
                            {lead.status === 'New' && (
                              <button
                                onClick={() => onUpdateLeadStatus(lead.id, 'Contacted')}
                                className="text-[11px] bg-sky-500/10 hover:bg-sky-500/20 text-sky-700 font-semibold px-2.5 py-1 rounded-md border border-sky-500/30 transition-all flex items-center gap-1"
                              >
                                <Icon icon="material-symbols:call" className="text-xs" /> Contact
                              </button>
                            )}
                            {lead.status === 'Contacted' && (
                              <button
                                onClick={() => onUpdateLeadStatus(lead.id, 'Quote Sent')}
                                className="text-[11px] bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 font-semibold px-2.5 py-1 rounded-md border border-indigo-500/30 transition-all flex items-center gap-1"
                              >
                                <Icon icon="material-symbols:send" className="text-xs" /> Send Quote
                              </button>
                            )}
                            {lead.status === 'Quote Sent' && (
                              <button
                                onClick={() => onUpdateLeadStatus(lead.id, 'Underwriting')}
                                className="text-[11px] bg-purple-500/10 hover:bg-purple-500/20 text-purple-700 font-semibold px-2.5 py-1 rounded-md border border-purple-500/30 transition-all flex items-center gap-1"
                              >
                                <Icon icon="material-symbols:shield" className="text-xs" /> Underwrite
                              </button>
                            )}
                            {lead.status === 'Underwriting' && (
                              <button
                                onClick={() => onUpdateLeadStatus(lead.id, 'Enrolled')}
                                className="text-[11px] bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 font-semibold px-2.5 py-1 rounded-md border border-emerald-500/30 transition-all flex items-center gap-1"
                              >
                                <Icon icon="material-symbols:verified" className="text-xs" /> Enroll
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-5 py-3.5 border-t border-outline-variant/30 flex items-center justify-between bg-surface-gray/40 flex-wrap gap-2">
          <span className="text-xs text-on-surface-variant">
            Showing <span className="font-semibold text-on-surface">{filtered.length}</span> of {leads.length} leads
          </span>
          <div className="flex gap-2 flex-wrap">
            {Object.entries({ New: 'text-sky-700', Contacted: 'text-indigo-700', Enrolled: 'text-emerald-700', 'Closed Lost': 'text-rose-700' }).map(([s, cls]) => (
              <span key={s} className={`text-[11px] font-semibold px-2.5 py-0.5 cursor-pointer rounded-md hover:bg-surface-gray transition-colors ${cls}`} onClick={() => setFilterStatus(s === filterStatus ? 'all' : s as LeadStatus)}>
                {s}: {leads.filter(l => l.status === s).length}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
