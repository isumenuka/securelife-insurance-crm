import { useState } from 'react';
import { InsurancePlan, Lead, LeadStatus, User } from '../../types';

interface LeadManagementProps {
  leads: Lead[];
  plans: InsurancePlan[];
  users: User[];
  onUpdateLeadStatus: (leadId: string, status: LeadStatus) => void;
  onAssignAdvisor: (leadId: string, advisorId: string) => void;
  onDeleteLead: (leadId: string) => void;
  onOpenQuote: () => void;
}

const STATUS_OPTIONS: LeadStatus[] = ['New', 'Contacted', 'Quote Sent', 'Underwriting', 'Enrolled', 'Closed Lost'];

const STATUS_BADGE: Record<LeadStatus, string> = {
  'New': 'badge-new',
  'Contacted': 'badge-inprogress',
  'Quote Sent': 'badge-inprogress',
  'Underwriting': 'badge-inprogress',
  'Enrolled': 'badge-enrolled',
  'Closed Lost': 'badge-lost',
};

export function LeadManagement({
  leads, plans, users, onUpdateLeadStatus, onAssignAdvisor, onDeleteLead, onOpenQuote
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

  const getPlanName = (planId?: string) => plans.find(p => p.id === planId)?.name || '—';

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="p-6 md:p-10 max-w-[1280px] mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl md:text-3xl text-on-surface">Lead Management</h2>
          <p className="text-sm text-on-surface-variant mt-1">Manage and track leads from the public quote form.</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search leads..."
              className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
            />
          </div>

          {/* Filter */}
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as any)}
            className="px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm text-on-surface-variant focus:border-primary focus:outline-none"
          >
            <option value="all">All Statuses</option>
            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          {/* Add Lead */}
          <button onClick={onOpenQuote} className="btn-primary flex items-center gap-2 whitespace-nowrap">
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Lead
          </button>
        </div>
      </div>

      {/* Lead Table */}
      <div className="bg-surface-container-lowest rounded-xl shadow-ambient border border-outline-variant/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/50">
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Name & Contact</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Plan Interest</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Date</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Assigned Advisor</th>
                <th className="py-4 px-6 text-xs font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-on-surface-variant text-sm">
                    <span className="material-symbols-outlined text-4xl block mb-2 opacity-30">search_off</span>
                    No leads found matching your search.
                  </td>
                </tr>
              ) : (
                filtered.map(lead => (
                  <tr key={lead.id} className="hover:bg-surface-gray/50 transition-colors group">
                    {/* Name & Contact */}
                    <td className="py-4 px-6">
                      <div className="font-semibold text-sm text-on-surface">{lead.fullName}</div>
                      <div className="text-xs text-on-surface-variant mt-0.5">{lead.email}</div>
                      <div className="text-xs text-on-surface-variant">{lead.phone}</div>
                    </td>

                    {/* Plan */}
                    <td className="py-4 px-6 text-sm text-on-surface-variant whitespace-nowrap">
                      <div>{getPlanName(lead.interestedPlanId)}</div>
                      <div className="text-xs">${(lead.desiredCoverage / 1000).toFixed(0)}k coverage</div>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-6 text-sm text-on-surface-variant whitespace-nowrap">
                      {formatDate(lead.createdAt)}
                    </td>

                    {/* Status */}
                    <td className="py-4 px-6">
                      <select
                        value={lead.status}
                        onChange={e => onUpdateLeadStatus(lead.id, e.target.value as LeadStatus)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none ${STATUS_BADGE[lead.status]}`}
                      >
                        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>

                    {/* Assigned Advisor */}
                    <td className="py-4 px-6">
                      <select
                        value={lead.assignedAdvisorId}
                        onChange={e => onAssignAdvisor(lead.id, e.target.value)}
                        className="block w-full text-sm py-1.5 pl-3 pr-8 border border-outline-variant/50 bg-surface-gray rounded-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
                      >
                        <option value="">Unassigned</option>
                        {advisors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => onDeleteLead(lead.id)}
                          className="p-1.5 text-on-surface-variant hover:text-error rounded-md hover:bg-error-container/20 transition-colors"
                          title="Delete Lead"
                        >
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-outline-variant/30 flex items-center justify-between bg-surface-container-lowest">
          <span className="text-sm text-on-surface-variant">
            Showing {filtered.length} of {leads.length} leads
          </span>
          <div className="flex gap-2">
            {Object.entries({ New: 'badge-new', Enrolled: 'badge-enrolled', 'Closed Lost': 'badge-lost' }).map(([s, cls]) => (
              <span key={s} className={`${cls} text-[11px] px-2 py-0.5 cursor-pointer`} onClick={() => setFilterStatus(s === filterStatus ? 'all' : s as LeadStatus)}>
                {s}: {leads.filter(l => l.status === s).length}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
