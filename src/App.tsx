import { Icon } from '@iconify/react';
import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlanCalculator } from './components/PlanCalculator';
import { PlansGrid } from './components/PlansGrid';
import { QuoteModal } from './components/QuoteModal';
import { PortalAuth } from './components/auth/PortalAuth';
import { CrmDashboard } from './components/crm/CrmDashboard';
import { LeadManagement } from './components/crm/LeadManagement';
import { PlanManagement } from './components/crm/PlanManagement';
import { UserManagement } from './components/crm/UserManagement';

import { InsurancePlan, Lead, LeadStatus, User, UserRole } from './types';
import { 
  fetchPlans, savePlanApi, deletePlanApi, 
  fetchLeads, saveLeadApi, updateLeadStatusApi, assignAdvisorApi, deleteLeadApi, 
  fetchUsers, saveUserApi 
} from './lib/api';

type CrmTab = 'dashboard' | 'leads' | 'plans' | 'users';

// Secret Un-guessable Enterprise Portal Paths
export const ADMIN_SECRET_PATH = '/secure-sys-admin-portal-key-9482701a';
export const ADVISOR_SECRET_PATH = '/advisor-workforce-portal-key-38419b';

export default function App() {
  const [activeTab, setActiveTab] = useState<'public' | 'crm'>('public');
  const [crmSubTab, setCrmSubTab] = useState<CrmTab>('dashboard');
  const [activeRole, setActiveRole] = useState<UserRole>('Admin');
  
  // Enterprise Auth State & Secret Routing
  const [authRoute, setAuthRoute] = useState<'none' | 'admin' | 'advisor'>('none');
  const [is404Error, setIs404Error] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Database State
  const [plans, setPlans] = useState<InsurancePlan[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [selectedPlanForQuote, setSelectedPlanForQuote] = useState<InsurancePlan | null>(null);

  // Initialize Route & Load DB Data
  useEffect(() => {
    async function loadInitialData() {
      setIsLoading(true);
      try {
        const [dbPlans, dbLeads, dbUsers] = await Promise.all([
          fetchPlans(),
          fetchLeads(),
          fetchUsers()
        ]);
        setPlans(dbPlans);
        setLeads(dbLeads);
        setUsers(dbUsers);
      } catch (err) {
        console.error('Failed loading data from database:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadInitialData();

    // Check stored session
    const storedToken = sessionStorage.getItem('sl_auth_token');
    const storedUserRaw = sessionStorage.getItem('sl_auth_user');

    if (storedToken && storedUserRaw) {
      try {
        const user: User = JSON.parse(storedUserRaw);
        setIsAuthenticated(true);
        setCurrentUser(user);
        setActiveRole(user.role);
        setActiveTab('crm');
      } catch (e) {
        sessionStorage.clear();
      }
    }

    // Inspect URL path for un-guessable secret routes
    const path = window.location.pathname.toLowerCase();
    
    // Check if user is trying to guess common admin/advisor paths (/admin, /advisor, /crm, etc.)
    const commonGuessablePaths = ['/admin', '/administrator', '/advisor', '/crm', '/wp-admin', '/login'];
    const isGuessing = commonGuessablePaths.some(p => path === p || path === `${p}/` || path.startsWith(`${p}/`));

    if (path.includes(ADMIN_SECRET_PATH)) {
      if (!storedToken) setAuthRoute('admin');
    } else if (path.includes(ADVISOR_SECRET_PATH)) {
      if (!storedToken) setAuthRoute('advisor');
    } else if (isGuessing && !storedToken) {
      // Security block: return 404 for guessed paths
      setIs404Error(true);
    }
  }, []);

  const handleOpenQuote = (plan?: InsurancePlan) => {
    setSelectedPlanForQuote(plan || null);
    setShowQuoteModal(true);
  };

  const handleLoginSuccess = (user: User, token: string) => {
    sessionStorage.setItem('sl_auth_token', token);
    sessionStorage.setItem('sl_auth_user', JSON.stringify(user));
    
    setIsAuthenticated(true);
    setCurrentUser(user);
    setActiveRole(user.role);
    setActiveTab('crm');
    setAuthRoute('none');
    setIs404Error(false);

    // Update browser URL to secret active path
    const secretPath = user.role === 'Admin' ? `${ADMIN_SECRET_PATH}/dashboard` : `${ADVISOR_SECRET_PATH}/dashboard`;
    window.history.pushState({}, '', secretPath);
  };

  const handleLogout = () => {
    sessionStorage.clear();
    setIsAuthenticated(false);
    setCurrentUser(null);
    setActiveTab('public');
    setCrmSubTab('dashboard');
    setAuthRoute('none');
    setIs404Error(false);
    window.history.pushState({}, '', '/');
  };

  const handleTabSwitch = (tab: 'public' | 'crm') => {
    if (tab === 'crm' && !isAuthenticated) {
      // Default to advisor secret path if attempting CRM switch
      setAuthRoute('advisor');
    } else {
      setActiveTab(tab);
      if (tab === 'public') setCrmSubTab('dashboard');
    }
  };

  const handleAddLead = async (newLead: Lead) => {
    setLeads(prev => [newLead, ...prev]);
    await saveLeadApi(newLead);
    const refreshed = await fetchLeads();
    if (refreshed.length > 0) setLeads(refreshed);
  };

  const handleUpdateLeadStatus = async (leadId: string, status: LeadStatus) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status } : l));
    await updateLeadStatusApi(leadId, status);
    const refreshed = await fetchLeads();
    if (refreshed.length > 0) setLeads(refreshed);
  };

  const handleAssignAdvisor = async (leadId: string, advisorId: string) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, assignedAdvisorId: advisorId } : l));
    await assignAdvisorApi(leadId, advisorId);
    const refreshed = await fetchLeads();
    if (refreshed.length > 0) setLeads(refreshed);
  };

  const handleDeleteLead = async (leadId: string) => {
    setLeads(prev => prev.filter(l => l.id !== leadId));
    await deleteLeadApi(leadId);
    const refreshed = await fetchLeads();
    setLeads(refreshed);
  };

  const handleAddPlan = async (newPlan: InsurancePlan) => {
    setPlans(prev => [...prev, newPlan]);
    await savePlanApi(newPlan);
    const refreshed = await fetchPlans();
    if (refreshed.length > 0) setPlans(refreshed);
  };

  const handleUpdatePlan = async (updatedPlan: InsurancePlan) => {
    setPlans(prev => prev.map(p => p.id === updatedPlan.id ? updatedPlan : p));
    await savePlanApi(updatedPlan);
    const refreshed = await fetchPlans();
    if (refreshed.length > 0) setPlans(refreshed);
  };

  const handleDeletePlan = async (planId: string) => {
    setPlans(prev => prev.filter(p => p.id !== planId));
    await deletePlanApi(planId);
    const refreshed = await fetchPlans();
    setPlans(refreshed);
  };

  const handleAddUser = async (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
    await saveUserApi(newUser);
    const refreshed = await fetchUsers();
    if (refreshed.length > 0) setUsers(refreshed);
  };

  const scrollToCalculator = () => {
    const el = document.getElementById('calculator-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems: { key: CrmTab; label: string; icon: string }[] = activeRole === 'Admin' ? [
    { key: 'dashboard', label: 'Executive Dashboard', icon: 'dashboard' },
    { key: 'leads', label: 'Leads Audit', icon: 'group' },
    { key: 'plans', label: 'Plans & Tiers', icon: 'description' },
    { key: 'users', label: 'Users & Staff', icon: 'manage-accounts' },
  ] : [
    { key: 'dashboard', label: 'Advisor Workspace', icon: 'dashboard' },
    { key: 'leads', label: 'Lead Management', icon: 'group' },
    { key: 'plans', label: 'Plans (Reference)', icon: 'description' },
  ];

  // 404 Access Denied Screen for Guessed Common Slugs (/admin, /advisor, /crm)
  if (is404Error && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-surface-gray flex flex-col justify-center items-center p-6 text-center text-on-surface font-sans">
        <div className="w-16 h-16 rounded-2xl bg-error/10 border border-error/20 flex items-center justify-center mb-4 text-error text-3xl">
          <Icon icon="material-symbols:block" />
        </div>
        <h1 className="font-display font-bold text-3xl text-trust-blue-deep tracking-tight mb-2">404 : Page Not Found</h1>
        <p className="text-sm text-on-surface-variant max-w-md mb-6 leading-relaxed">
          Standard administrative routes are disabled for security enforcement. Standard endpoints like <code className="text-primary font-mono bg-surface-container px-1.5 py-0.5 rounded border border-outline-variant/30">/admin</code> are obfuscated against automated scanners.
        </p>
        <button
          onClick={() => {
            setIs404Error(false);
            window.history.pushState({}, '', '/');
          }}
          className="btn-primary flex items-center gap-2"
        >
          <Icon icon="material-symbols:arrow-back" /> Return to Public Website
        </button>
      </div>
    );
  }

  // Dedicated Secret Route Login View
  if (authRoute !== 'none' && !isAuthenticated) {
    return (
      <PortalAuth
        role={authRoute === 'admin' ? 'Admin' : 'Advisor'}
        users={users}
        onLoginSuccess={handleLoginSuccess}
        onCancel={() => {
          setAuthRoute('none');
          window.history.pushState({}, '', '/');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface-gray text-on-surface">
      {/* Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabSwitch}
        activeRole={activeRole}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenQuote={() => handleOpenQuote()}
      />

      {isLoading && (
        <div className="bg-primary text-on-primary text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
          <Icon icon="material-symbols:progress-activity" className="animate-spin text-sm" />
          Synchronizing live data with Supabase PostgreSQL Database…
        </div>
      )}

      {activeTab === 'public' || !isAuthenticated ? (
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
        /* ── CRM Portal - Sidebar Layout (Protected) ───────── */
        <div className="flex flex-1 overflow-hidden">

          {/* Sidebar */}
          <aside className="hidden md:flex flex-col fixed left-0 top-16 h-[calc(100dvh-4rem)] w-[240px] bg-surface-container-lowest border-r border-outline-variant/40 py-6 z-20 custom-scroll overflow-y-auto">
            {/* Brand */}
            <div className="px-6 mb-8">
              <h2 className="font-display font-bold text-sm text-on-surface">
                {activeRole === 'Admin' ? 'Executive Admin Panel' : 'Advisor Workspace'}
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">Role: <span className="font-semibold text-primary">{activeRole}</span></p>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 px-3 space-y-0.5">
              <p className="px-3 text-[10px] font-bold tracking-wider text-on-surface-variant/70 uppercase mb-2">Main Menu</p>
              {navItems.map(({ key, label, icon }) => (
                <button
                  key={key}
                  onClick={() => setCrmSubTab(key)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    crmSubTab === key 
                      ? 'bg-surface-gray text-primary' 
                      : 'text-on-surface-variant hover:bg-surface-gray/50 hover:text-on-surface'
                  }`}
                >
                  <Icon icon={`material-symbols:${icon}`} className="text-[18px]" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>

            {/* Footer Nav */}
            <div className="px-3 pt-4 border-t border-outline-variant/30 space-y-0.5">
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-error hover:bg-error-container/20 transition-colors">
                <Icon icon="material-symbols:logout" className="text-[18px]" />
                <span>Log Out</span>
              </button>
            </div>
          </aside>

          {/* Mobile Tab Bar */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest border-t border-outline-variant/40 z-30 flex pb-[env(safe-area-inset-bottom)]">
            {navItems.map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setCrmSubTab(key)}
                className={`flex-1 flex flex-col items-center gap-1 py-3 text-[10px] font-medium transition-colors ${
                  crmSubTab === key ? 'text-primary' : 'text-on-surface-variant'
                }`}
              >
                <Icon icon={`material-symbols:${icon}`} className="text-[20px]" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Main Content Area */}
          <main className="flex-1 md:ml-[240px] h-[calc(100dvh-4rem)] overflow-y-auto bg-surface-gray pb-20 md:pb-0">
            {crmSubTab === 'dashboard' && (
              <CrmDashboard leads={leads} plans={plans} users={users} currentUser={currentUser} activeRole={activeRole} />
            )}
            {crmSubTab === 'leads' && (
              <LeadManagement
                leads={leads}
                plans={plans}
                users={users}
                activeRole={activeRole}
                onUpdateLeadStatus={handleUpdateLeadStatus}
                onAssignAdvisor={handleAssignAdvisor}
                onDeleteLead={handleDeleteLead}
                onOpenQuote={() => handleOpenQuote()}
              />
            )}
            {crmSubTab === 'plans' && (
              <PlanManagement
                plans={plans}
                activeRole={activeRole}
                onAddPlan={handleAddPlan}
                onUpdatePlan={handleUpdatePlan}
                onDeletePlan={handleDeletePlan}
              />
            )}
            {crmSubTab === 'users' && (
              <UserManagement users={users} leads={leads} activeRole={activeRole} onAddUser={handleAddUser} />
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
