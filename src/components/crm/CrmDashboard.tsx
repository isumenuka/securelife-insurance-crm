import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';
import { InsurancePlan, Lead, User, UserRole } from '../../types';

interface CrmDashboardProps {
  leads: Lead[];
  plans: InsurancePlan[];
  users: User[];
  currentUser?: User | null;
  activeRole?: UserRole;
}

export function CrmDashboard({ leads, plans, users, currentUser, activeRole = 'Admin' }: CrmDashboardProps) {
  const isAdvisor = activeRole === 'Advisor';

  // Advisor-specific filtering
  const myAdvisorId = currentUser?.id || 'usr-adv-1';
  const myLeads = isAdvisor ? leads.filter(l => l.assignedAdvisorId === myAdvisorId) : leads;
  
  const totalLeads = myLeads.length;
  const newLeads = myLeads.filter(l => l.status === 'New').length;
  const enrolled = myLeads.filter(l => l.status === 'Enrolled').length;
  const lost = myLeads.filter(l => l.status === 'Closed Lost').length;
  const contacted = myLeads.filter(l => l.status === 'Contacted').length;
  const quoteSent = myLeads.filter(l => l.status === 'Quote Sent').length;
  const conversionRate = totalLeads > 0 ? Math.round((enrolled / totalLeads) * 100) : 0;

  // Admin calculations
  const advisors = users.filter(u => u.role === 'Advisor');
  const getAdvisorLeadCount = (advisorId: string) =>
    leads.filter(l => l.assignedAdvisorId === advisorId && l.status === 'Enrolled').length;

  const topAdvisors = advisors
    .map(a => ({ ...a, closed: getAdvisorLeadCount(a.id) }))
    .sort((a, b) => b.closed - a.closed)
    .slice(0, 3);

  const maxClosed = topAdvisors[0]?.closed || 1;

  return (
    <div className="p-6 md:p-10 max-w-[1280px] mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-on-surface">
              {isAdvisor ? `Advisor Dashboard` : 'Executive Sales Overview'}
            </h2>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
              {isAdvisor ? 'Advisor View' : 'Admin Control'}
            </span>
          </div>
          <p className="text-sm text-on-surface-variant mt-1">
            {isAdvisor 
              ? `Welcome back, ${currentUser?.name || 'Advisor'}. Here is your personal pipeline overview.`
              : "Company-wide CRM pipeline metrics, advisor performance, and active policies."}
          </p>
        </div>
      </div>

      {/* Metric Strip */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
        className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-outline-variant/30"
      >
        {(isAdvisor ? [
          { label: 'Assigned Leads', value: totalLeads, icon: 'group' },
          { label: 'Quotes Pending', value: contacted + quoteSent, icon: 'trending-up' },
          { label: 'Enrolled Policies', value: enrolled, icon: 'verified' },
          { label: 'My Conversion Rate', value: `${conversionRate}%`, icon: 'leaderboard' },
        ] : [
          { label: 'Total Company Leads', value: totalLeads, icon: 'group' },
          { label: 'In Active Pipeline', value: contacted + quoteSent, icon: 'trending-up' },
          { label: 'Total Enrolled', value: enrolled, icon: 'verified' },
          { label: 'Closed Lost', value: lost, icon: 'cancel' },
        ]).map(({ label, value, icon }) => (
          <motion.div variants={{ hidden: { opacity: 0, y: 5 }, visible: { opacity: 1, y: 0 } }} key={label} className="flex-1 p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">{label}</p>
              <p className="font-display font-bold text-2xl text-on-surface">{value}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-surface-gray flex items-center justify-center text-trust-blue-deep border border-outline-variant/60 shadow-2xs">
              <Icon icon={`material-symbols:${icon}`} className="text-xl" />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Pipeline or My Leads */}
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm overflow-hidden flex flex-col">
          <div className="border-b border-outline-variant/30 px-6 py-4 flex justify-between items-center">
            <h3 className="font-semibold text-sm text-on-surface">
              {isAdvisor ? 'My Assigned Client Leads' : 'Company Pipeline Distribution'}
            </h3>
          </div>

          <div className="p-6 flex-1">
            {isAdvisor ? (
              myLeads.length > 0 ? (
                <div className="space-y-3">
                  {myLeads.slice(0, 5).map(lead => (
                    <div key={lead.id} className="p-3.5 rounded-lg border border-outline-variant/30 bg-surface-gray/30 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-sm text-on-surface">{lead.fullName}</p>
                        <p className="text-xs text-on-surface-variant">{lead.email} · {lead.phone}</p>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                        {lead.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-on-surface-variant text-center py-6">No assigned leads currently.</p>
              )
            ) : (
              totalLeads > 0 ? (
                <>
                  <div className="flex w-full h-3 rounded-full overflow-hidden mb-4">
                    <div style={{ width: `${(newLeads / totalLeads) * 100}%` }} className="bg-primary/20" title="New" />
                    <div style={{ width: `${(contacted / totalLeads) * 100}%` }} className="bg-primary/50" title="Contacted" />
                    <div style={{ width: `${(enrolled / totalLeads) * 100}%` }} className="bg-primary" title="Enrolled" />
                  </div>
                  <div className="grid grid-cols-3 text-sm">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5"><div className="w-2 h-2 rounded-full bg-primary/20" /><span className="text-on-surface font-medium">{newLeads}</span></div>
                      <span className="text-xs text-on-surface-variant">New</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5"><div className="w-2 h-2 rounded-full bg-primary/50" /><span className="text-on-surface font-medium">{contacted}</span></div>
                      <span className="text-xs text-on-surface-variant">Contacted</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5"><div className="w-2 h-2 rounded-full bg-primary" /><span className="text-on-surface font-medium">{enrolled}</span></div>
                      <span className="text-xs text-on-surface-variant">Enrolled</span>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-on-surface-variant text-center py-6">No pipeline data available.</p>
              )
            )}
          </div>
        </div>

        {/* Right Column: Top Advisors (Admin) or Performance Breakdown (Advisor) */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm overflow-hidden">
          <div className="border-b border-surface-variant px-6 py-4">
            <h3 className="font-semibold text-sm text-on-surface">
              {isAdvisor ? 'Advisor Target Progress' : 'Top Performing Advisors'}
            </h3>
          </div>

          <div className="p-6 space-y-5">
            {isAdvisor ? (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center text-xs text-on-surface-variant mb-1">
                    <span>Monthly Enrollment Goal</span>
                    <span className="font-bold text-primary">{enrolled} / 5</span>
                  </div>
                  <div className="w-full bg-surface-variant rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${Math.min((enrolled / 5) * 100, 100)}%` }} />
                  </div>
                </div>
                <div className="p-4 bg-secure-teal-light/50 border border-secondary/20 rounded-xl">
                  <p className="text-xs font-semibold text-secondary mb-1 flex items-center gap-1">
                    <Icon icon="material-symbols:lightbulb" /> Tip for Advisors:
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Follow up with prospective clients in 'Quote Sent' status within 48 hours to boost enrollment conversions.
                  </p>
                </div>
              </div>
            ) : (
              topAdvisors.length === 0 ? (
                <p className="text-sm text-on-surface-variant text-center py-4">No advisor data yet.</p>
              ) : (
                topAdvisors.map(({ id, name, closed }, i) => {
                  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2);
                  const colors = ['bg-primary-fixed-dim text-primary', 'bg-secondary-fixed-dim text-on-secondary-container', 'bg-tertiary-fixed-dim text-on-tertiary-container'];
                  return (
                    <div key={id} className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm shrink-0 ${colors[i] || colors[0]}`}>
                        {initials}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-on-surface">{name}</span>
                          <span className="text-xs text-on-surface-variant">{closed} enrolled</span>
                        </div>
                        <div className="w-full bg-surface-variant rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${i === 0 ? 'bg-primary' : i === 1 ? 'bg-secondary' : 'bg-tertiary-fixed-dim'}`}
                            style={{ width: `${Math.round((closed / maxClosed) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              )
            )}
          </div>
        </div>
      </div>

      {/* Active Insurance Plans Reference */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm overflow-hidden">
        <div className="border-b border-outline-variant/30 px-6 py-4">
          <h3 className="font-semibold text-sm text-on-surface">Active Insurance Plans Reference</h3>
        </div>
        <div className="divide-y divide-outline-variant/30">
          {plans.map(plan => (
            <div key={plan.id} className="flex items-center justify-between px-6 py-3">
              <div>
                <p className="font-medium text-sm text-on-surface">{plan.name}</p>
                <p className="text-xs text-on-surface-variant mt-0.5">{plan.tier} · Ages {plan.minAge}–{plan.maxAge}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-sm text-on-surface">${plan.monthlyPremium}<span className="text-xs text-on-surface-variant">/mo</span></p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-wider mt-0.5">${(plan.maxCoverage / 1000).toFixed(0)}k max</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
