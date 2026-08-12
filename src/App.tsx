import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlanCalculator } from './components/PlanCalculator';
import { PlansGrid } from './components/PlansGrid';
import { QuoteModal } from './components/QuoteModal';
import { CrmDashboard } from './components/crm/CrmDashboard';
import { LeadManagement } from './components/crm/LeadManagement';
import { PlanManagement } from './components/crm/PlanManagement';
import { UserManagement } from './components/crm/UserManagement';

import { INITIAL_PLANS, INITIAL_LEADS, INITIAL_USERS } from './data/mockData';
import { InsurancePlan, Lead, LeadStatus, User, UserRole } from './types';

type CrmTab = 'dashboard' | 'leads' | 'plans' | 'users';

export default function App() {
  const [activeTab, setActiveTab] = useState<'public' | 'crm'>('public');
  const [crmSubTab, setCrmSubTab] = useState<CrmTab>('dashboard');
  const [activeRole, setActiveRole] = useState<UserRole>('Admin');
  // State with LocalStorage persistence
  const [plans, setPlans] = useState<InsurancePlan[]>(() => {
    const saved = localStorage.getItem('securelife_plans');
    return saved ? JSON.parse(saved) : INITIAL_PLANS;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('securelife_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  const [users] = useState<User[]>(INITIAL_USERS);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [selectedPlanForQuote, setSelectedPlanForQuote] = useState<InsurancePlan | null>(null);

  useEffect(() => {
    localStorage.setItem('securelife_plans', JSON.stringify(plans));
  }, [plans]);

  useEffect(() => {
    localStorage.setItem('securelife_leads', JSON.stringify(leads));
  }, [leads]);

  const handleOpenQuote = (plan?: InsurancePlan) => {
    setSelectedPlanForQuote(plan || null);
    setShowQuoteModal(true);
  };

  const handleAddLead = (newLead: Lead) => {
    setLeads([newLead, ...leads]);
  };

  const handleUpdateLeadStatus = (leadId: string, status: LeadStatus) => {
    setLeads(leads.map(l => l.id === leadId ? { ...l, status } : l));
  };

  const handleAssignAdvisor = (leadId: string, advisorId: string) => {
    setLeads(leads.map(l => l.id === leadId ? { ...l, assignedAdvisorId: advisorId } : l));
  };

  const handleDeleteLead = (leadId: string) => {
    setLeads(leads.filter(l => l.id !== leadId));
  };

  const handleAddPlan = (newPlan: InsurancePlan) => {
    setPlans([...plans, newPlan]);
  };

  const handleUpdatePlan = (updatedPlan: InsurancePlan) => {
    setPlans(plans.map(p => p.id === updatedPlan.id ? updatedPlan : p));
  };

  const handleDeletePlan = (planId: string) => {
    setPlans(plans.filter(p => p.id !== planId));
  };

  const scrollToCalculator = () => {
    const el = document.getElementById('calculator-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems: { key: CrmTab; label: string; icon: string }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { key: 'leads', label: 'Leads', icon: 'group' },
    { key: 'plans', label: 'Plans', icon: 'description' },
    { key: 'users', label: 'Users', icon: 'manage_accounts' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface-gray text-on-surface">
      {/* Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => { setActiveTab(tab); if (tab === 'public') setCrmSubTab('dashboard'); }}
        activeRole={activeRole}
        setActiveRole={setActiveRole}
        onOpenQuote={() => handleOpenQuote()}
      />

      {activeTab === 'public' ? (
        /* ── Public Website ──────────────────────────────── */
        <main className="flex-1">
          <Hero
            onOpenQuote={() => handleOpenQuote()}
            onGoToCalculator={scrollToCalculator}
          />
          <PlanCalculator
            plans={plans}
            onSelectRecommendedPlan={(plan) => handleOpenQuote(plan)}
          />
          <PlansGrid
            plans={plans}
            onOpenQuote={(plan) => handleOpenQuote(plan)}
          />

          {/* Public Footer */}
          <footer className="bg-surface-container-low border-t border-outline-variant py-12">
            <div className="max-w-[1280px] mx-auto px-10 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-2 mb-4">
                <img src="/assets/logo/logo.png" alt="SecureLife Logo" className="h-8 w-auto object-contain" />
                <span className="font-display font-bold text-xl text-trust-blue-deep tracking-tight">SecureLife</span>
              </div>
              <nav className="flex flex-wrap justify-center gap-6">
                {['Privacy Policy', 'Terms of Service', 'Contact Us', 'Careers'].map(l => (
                  <a key={l} href="#" className="text-sm text-on-surface-variant hover:text-primary hover:underline transition-all">{l}</a>
                ))}
              </nav>
              <p className="text-xs text-on-surface-variant text-center md:text-right">
                © 2026 SecureLife Insurance PLC. All rights reserved.<br />
                <a href="https://github.com/isumenuka/securelife-insurance-crm" target="_blank" rel="noreferrer" className="underline hover:text-primary">github.com/isumenuka/securelife-insurance-crm</a>
              </p>
            </div>
          </footer>
        </main>
      ) : (
        /* ── CRM Portal — Sidebar Layout ─────────────────── */
        <div className="flex flex-1 overflow-hidden">

          {/* Sidebar */}
          <aside className="hidden md:flex flex-col fixed left-0 top-16 h-[calc(100vh-4rem)] w-[260px] bg-trust-blue-deep shadow-lg py-6 z-20 custom-scroll overflow-y-auto">
            {/* Brand */}
            <div className="px-6 mb-6">
              <h2 className="font-display font-bold text-lg text-on-primary">SecureLife CRM</h2>
              <p className="text-xs text-on-primary/60 mt-0.5">Internal Portal — <span className="text-secondary-fixed">{activeRole}</span></p>
            </div>

            {/* New Quote CTA */}
            <div className="px-4 mb-6">
              <button
                onClick={() => handleOpenQuote()}
                className="w-full bg-primary text-on-primary font-semibold text-sm py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors hover:bg-primary-container shadow-interactive"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                New Quote
              </button>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 px-3 space-y-1">
              {navItems.map(({ key, label, icon }) => (
                <button
                  key={key}
                  onClick={() => setCrmSubTab(key)}
                  className={crmSubTab === key ? 'nav-item-active w-full text-left' : 'nav-item w-full text-left'}
                >
                  <span className={`material-symbols-outlined ${crmSubTab === key ? 'filled' : ''}`}>{icon}</span>
                  <span>{label}</span>
                </button>
              ))}
            </nav>

            {/* Footer Nav */}
            <div className="px-3 pt-4 border-t border-on-primary/10 space-y-1">
              <button className="nav-item w-full text-left">
                <span className="material-symbols-outlined">help</span>
                <span>Help</span>
              </button>
              <button onClick={() => setActiveTab('public')} className="nav-item w-full text-left">
                <span className="material-symbols-outlined">logout</span>
                <span>Back to Site</span>
              </button>
            </div>
          </aside>

          {/* Mobile Tab Bar */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-trust-blue-deep z-30 flex border-t border-on-primary/10">
            {navItems.map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setCrmSubTab(key)}
                className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-semibold transition-colors ${
                  crmSubTab === key ? 'text-secondary-fixed' : 'text-on-primary/60'
                }`}
              >
                <span className={`material-symbols-outlined text-[22px] ${crmSubTab === key ? 'filled' : ''}`}>{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Main Content Area */}
          <main className="flex-1 md:ml-[260px] h-[calc(100vh-4rem)] overflow-y-auto custom-scroll bg-surface-gray pb-16 md:pb-0">
            {crmSubTab === 'dashboard' && (
              <CrmDashboard leads={leads} plans={plans} users={users} />
            )}
            {crmSubTab === 'leads' && (
              <LeadManagement
                leads={leads}
                plans={plans}
                users={users}
                onUpdateLeadStatus={handleUpdateLeadStatus}
                onAssignAdvisor={handleAssignAdvisor}
                onDeleteLead={handleDeleteLead}
                onOpenQuote={() => handleOpenQuote()}
              />
            )}
            {crmSubTab === 'plans' && (
              <PlanManagement
                plans={plans}
                onAddPlan={handleAddPlan}
                onUpdatePlan={handleUpdatePlan}
                onDeletePlan={handleDeletePlan}
              />
            )}
            {crmSubTab === 'users' && (
              <UserManagement users={users} leads={leads} />
            )}
          </main>
        </div>
      )}

      {/* Quote Modal */}
      <QuoteModal
        isOpen={showQuoteModal}
        onClose={() => setShowQuoteModal(false)}
        selectedPlan={selectedPlanForQuote}
        plans={plans}
        advisors={users.filter(u => u.role === 'Advisor')}
        onAddLead={handleAddLead}
      />
    </div>
  );
}
