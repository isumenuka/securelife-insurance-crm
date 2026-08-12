import { motion } from 'framer-motion';
import { InsurancePlan, Lead, User } from '../../types';

interface CrmDashboardProps {
  leads: Lead[];
  plans: InsurancePlan[];
  users: User[];
}

export function CrmDashboard({ leads, plans, users }: CrmDashboardProps) {
  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === 'New').length;
  const enrolled = leads.filter(l => l.status === 'Enrolled').length;
  const lost = leads.filter(l => l.status === 'Closed Lost').length;
  
  const contacted = leads.filter(l => l.status === 'Contacted').length;
  const quoteSent = leads.filter(l => l.status === 'Quote Sent').length;

  const advisors = users.filter(u => u.role === 'Advisor');

  const getAdvisorLeadCount = (advisorId: string) =>
    leads.filter(l => l.assignedAdvisorId === advisorId && l.status === 'Enrolled').length;

  const topAdvisors = advisors
    .map(a => ({ ...a, closed: getAdvisorLeadCount(a.id) }))
    .sort((a, b) => b.closed - a.closed)
    .slice(0, 3);

  const maxClosed = topAdvisors[0]?.closed || 1;

  const pipeline = [
    { label: 'New Leads', count: newLeads, color: 'bg-primary-container', textColor: 'text-on-primary', width: 'w-full' },
    { label: 'Contacted', count: contacted, color: 'bg-trust-blue-deep', textColor: 'text-on-primary', width: 'w-3/4' },
    { label: 'Enrolled', count: enrolled, color: 'bg-secondary', textColor: 'text-on-secondary', width: 'w-1/2' },
  ];

  return (
    <div className="p-6 md:p-10 max-w-[1280px] mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl md:text-3xl text-on-surface">Sales Overview</h2>
          <p className="text-sm text-on-surface-variant mt-1">Today's key metrics and pipeline status.</p>
        </div>
      </div>

      {/* Metric Cards */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { label: 'Total Leads', value: totalLeads, icon: 'groups', iconColor: 'bg-primary-fixed-dim text-primary' },
          { label: 'In Pipeline', value: contacted + quoteSent, icon: 'trending_up', iconColor: 'bg-secondary-fixed-dim text-secondary' },
          { label: 'Total Enrolled', value: enrolled, icon: 'verified', iconColor: 'bg-tertiary-fixed-dim text-tertiary' },
          { label: 'Lost', value: lost, icon: 'cancel', iconColor: 'bg-error-container text-on-error-container' },
        ].map(({ label, value, icon, iconColor }) => (
          <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} key={label} className="bg-surface-container-lowest rounded-2xl p-5 shadow-ambient border border-outline-variant/30 hover:shadow-interactive transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">{label}</p>
              <p className="font-display font-bold text-3xl text-on-surface">{value}</p>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconColor}`}>
              <span className="material-symbols-outlined text-[24px]">{icon}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Pipeline + Top Advisors */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline Funnel */}
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-xl shadow-ambient border border-outline-variant/20 overflow-hidden">
          <div className="border-b border-surface-variant px-6 py-4 flex justify-between items-center">
            <h3 className="font-semibold text-sm text-on-surface">Sales Pipeline</h3>
            <span className="text-xs text-primary font-semibold cursor-pointer hover:underline">View Details</span>
          </div>
          <div className="p-6 flex flex-col items-center gap-3 py-8">
            {pipeline.map(({ label, count, color, textColor, width }) => (
              <div key={label} className={`${width} max-w-md ${color} ${textColor} text-center py-3 rounded-lg shadow-sm relative`}>
                <span className="font-semibold text-sm">{label} ({count})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Advisors */}
        <div className="bg-surface-container-lowest rounded-xl shadow-ambient border border-outline-variant/20 overflow-hidden">
          <div className="border-b border-surface-variant px-6 py-4">
            <h3 className="font-semibold text-sm text-on-surface">Top Advisors</h3>
          </div>
          <div className="p-6 space-y-5">
            {topAdvisors.length === 0 ? (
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
            )}
          </div>
        </div>
      </div>

      {/* Plans Summary */}
      <div className="bg-surface-container-lowest rounded-xl shadow-ambient border border-outline-variant/20 overflow-hidden">
        <div className="border-b border-surface-variant px-6 py-4">
          <h3 className="font-semibold text-sm text-on-surface">Active Insurance Plans</h3>
        </div>
        <div className="divide-y divide-outline-variant/30">
          {plans.map(plan => (
            <div key={plan.id} className="flex items-center justify-between px-6 py-4 hover:bg-surface-gray/50 transition-colors">
              <div>
                <p className="font-semibold text-sm text-on-surface">{plan.name}</p>
                <p className="text-xs text-on-surface-variant mt-0.5">{plan.tier} · Ages {plan.minAge}–{plan.maxAge}</p>
              </div>
              <div className="text-right">
                <p className="font-display font-bold text-lg text-primary">${plan.monthlyPremium}<span className="text-xs font-normal text-on-surface-variant">/mo</span></p>
                <p className="text-xs text-on-surface-variant">Up to ${(plan.maxCoverage / 1000).toFixed(0)}k</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
