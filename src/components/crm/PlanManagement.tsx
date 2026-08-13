import { Icon } from '@iconify/react';
import { useState } from 'react';
import { InsurancePlan, PlanTier, UserRole } from '../../types';

interface PlanManagementProps {
  plans: InsurancePlan[];
  activeRole?: UserRole;
  onAddPlan: (plan: InsurancePlan) => void;
  onUpdatePlan: (plan: InsurancePlan) => void;
  onDeletePlan: (planId: string) => void;
}

const EMPTY_FORM = {
  name: '',
  tier: 'Basic' as PlanTier,
  tagline: '',
  monthlyPremium: '',
  maxCoverage: '',
  minAge: '18',
  maxAge: '65',
  policyTermYears: '20',
  features: '',
};

const TIER_COLORS: Record<PlanTier, string> = {
  Basic: 'bg-surface-container-highest text-on-surface',
  Gold: 'bg-primary-fixed text-on-primary-fixed-variant',
  Premium: 'bg-secondary-fixed text-on-secondary-fixed',
};

export function PlanManagement({ plans, activeRole = 'Admin', onAddPlan, onUpdatePlan, onDeletePlan }: PlanManagementProps) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const planData: InsurancePlan = {
      id: editingId || `plan-${Date.now()}`,
      name: form.name,
      tier: form.tier,
      tagline: form.tagline,
      monthlyPremium: Number(form.monthlyPremium),
      maxCoverage: Number(form.maxCoverage),
      minAge: Number(form.minAge),
      maxAge: Number(form.maxAge),
      policyTermYears: Number(form.policyTermYears),
      features: form.features.split(',').map(f => f.trim()).filter(Boolean),
      popular: form.tier === 'Gold',
    };

    if (editingId) onUpdatePlan(planData);
    else onAddPlan(planData);

    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const handleEdit = (plan: InsurancePlan) => {
    setEditingId(plan.id);
    setForm({
      name: plan.name,
      tier: plan.tier,
      tagline: plan.tagline,
      monthlyPremium: String(plan.monthlyPremium),
      maxCoverage: String(plan.maxCoverage),
      minAge: String(plan.minAge),
      maxAge: String(plan.maxAge),
      policyTermYears: String(plan.policyTermYears),
      features: plan.features.join(', '),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredPlans = plans.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.tier.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-10 max-w-[1280px] mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-on-surface">Plan Management</h2>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
              Role: {activeRole}
            </span>
          </div>
          <p className="text-sm text-on-surface-variant mt-1">Configure and manage insurance plan offerings in Supabase.</p>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plans List - 2 cols */}
        <div className="lg:col-span-2 space-y-4">
          {/* Search */}
          <div className="relative">
            <Icon icon="material-symbols:search" className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search plans..."
              className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all"
            />
          </div>

          {filteredPlans.length === 0 ? (
            <div className="text-center py-12 text-on-surface-variant bg-surface-container-lowest rounded-xl border border-outline-variant/20">
              <Icon icon="material-symbols:description-off" className="text-4xl block mb-2 opacity-30" />
              No plans found.
            </div>
          ) : (
            filteredPlans.map(plan => (
              <div
                key={plan.id}
                className={`bg-surface-container-lowest rounded-xl shadow-sm border p-6 relative overflow-hidden group transition-all hover:border-primary/50 ${
                  plan.popular ? 'border-secondary' : 'border-outline-variant/40'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold px-3 py-1 rounded-bl-lg">
                    Recommended
                  </div>
                )}

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-display font-bold text-lg text-trust-blue-deep">{plan.name}</h4>
                    <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded mt-1 ${TIER_COLORS[plan.tier]}`}>
                      {plan.tier}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="font-display font-bold text-2xl text-primary">${plan.monthlyPremium}</div>
                    <div className="text-xs text-on-surface-variant">/ month base</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5 pt-4 border-t border-outline-variant/30">
                  {[
                    { label: 'Age Limit', value: `${plan.minAge}–${plan.maxAge}` },
                    { label: 'Max Coverage', value: `$${(plan.maxCoverage / 1000).toFixed(0)}k` },
                    { label: 'Policy Term', value: `${plan.policyTermYears}yr` },
                    { label: 'Features', value: `${plan.features.length} items` },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div className="text-xs text-on-surface-variant mb-0.5">{label}</div>
                      <div className="text-sm font-semibold text-on-surface">{value}</div>
                    </div>
                  ))}
                </div>

                {activeRole === 'Admin' && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEdit(plan)}
                      className="flex-1 bg-surface-container hover:bg-surface-container-high text-primary text-sm font-semibold py-2 rounded-lg transition-colors border border-transparent hover:border-primary/20"
                    >
                      Edit Tier
                    </button>
                    <button
                      onClick={() => onDeletePlan(plan.id)}
                      className="w-10 h-10 rounded-lg border border-outline-variant hover:border-error hover:text-error hover:bg-error-container/10 flex items-center justify-center transition-colors text-on-surface-variant"
                      title="Delete Plan"
                    >
                      <Icon icon="material-symbols:delete" className="text-[20px]" />
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Add/Edit Form for Admin OR Reference Card for Advisor */}
        <div className="lg:col-span-1">
          {activeRole === 'Admin' ? (
            <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/40 p-6 sticky top-6">
            <div className="flex items-center gap-2 mb-6 border-b border-outline-variant pb-4">
              <Icon icon={`material-symbols:${editingId ? 'edit' : 'add_circle'}`} className="text-primary" />
              <h4 className="font-display font-bold text-lg text-trust-blue-deep">
                {editingId ? 'Edit Plan Tier' : 'Create New Tier'}
              </h4>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Plan Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required
                  placeholder="e.g. Platinum Plus"
                  className="w-full px-3 py-2 bg-surface-gray border border-outline-variant rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Tier</label>
                <select name="tier" value={form.tier} onChange={handleChange}
                  className="w-full px-3 py-2 bg-surface-gray border border-outline-variant rounded-lg text-sm focus:border-primary focus:outline-none">
                  <option value="Basic">Basic</option>
                  <option value="Gold">Gold</option>
                  <option value="Premium">Premium</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Tagline</label>
                <input name="tagline" value={form.tagline} onChange={handleChange}
                  placeholder="Short description"
                  className="w-full px-3 py-2 bg-surface-gray border border-outline-variant rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Base Premium ($/mo) *</label>
                <input name="monthlyPremium" type="number" min="1" value={form.monthlyPremium} onChange={handleChange} required
                  placeholder="0.00"
                  className="w-full px-3 py-2 bg-surface-gray border border-outline-variant rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Max Coverage ($) *</label>
                <input name="maxCoverage" type="number" min="1" value={form.maxCoverage} onChange={handleChange} required
                  placeholder="500000"
                  className="w-full px-3 py-2 bg-surface-gray border border-outline-variant rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Min Age</label>
                  <input name="minAge" type="number" value={form.minAge} onChange={handleChange}
                    className="w-full px-3 py-2 bg-surface-gray border border-outline-variant rounded-lg text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Max Age</label>
                  <input name="maxAge" type="number" value={form.maxAge} onChange={handleChange}
                    className="w-full px-3 py-2 bg-surface-gray border border-outline-variant rounded-lg text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5">Key Benefits (comma-separated)</label>
                <textarea name="features" value={form.features} onChange={handleChange} rows={3}
                  placeholder="Coverage A, Coverage B, ..."
                  className="w-full px-3 py-2 bg-surface-gray border border-outline-variant rounded-lg text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none transition-all"
                />
              </div>

              <div className="pt-3 border-t border-outline-variant/30 flex gap-2">
                <button type="submit" className="flex-1 bg-surface-gray border border-outline-variant/60 hover:bg-surface-container transition-colors py-2 rounded-md text-sm font-medium flex items-center justify-center gap-2">
                  <Icon icon="material-symbols:save" className="text-[16px]" />
                  {editingId ? 'Update Plan' : 'Save Plan Tier'}
                </button>
                {editingId && (
                  <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}
                    className="px-4 py-3 border border-outline-variant text-on-surface-variant rounded-lg hover:bg-surface-container transition-colors text-sm">
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
          ) : (
            <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/40 p-6 sticky top-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-outline-variant pb-4 text-primary font-bold">
                <Icon icon="material-symbols:info" className="text-xl" />
                <h4>Advisor Policy Reference</h4>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                As an Advisor, you have read-only reference access to live insurance plans and eligibility rules.
              </p>
              <div className="p-3 bg-surface-gray rounded-lg text-xs space-y-1">
                <p className="font-semibold text-on-surface">Need a plan modification?</p>
                <p className="text-on-surface-variant">Contact your Administrator to request adjustments to policy terms, coverage caps, or monthly rates.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
