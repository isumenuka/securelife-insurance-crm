import { useState } from 'react';
import { UserRole } from '../types';

interface NavbarProps {
  activeTab: 'public' | 'crm';
  setActiveTab: (tab: 'public' | 'crm') => void;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  onOpenQuote: () => void;
}

export function Navbar({ activeTab, setActiveTab, activeRole, setActiveRole, onOpenQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant shadow-sm">
      <div className="flex justify-between items-center w-full px-4 md:px-10 max-w-[1280px] mx-auto h-16">

        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <img src="/assets/logo/logo.png" alt="SecureLife Logo" className="h-8 w-auto object-contain" />
          <span className="font-display font-bold text-xl text-trust-blue-deep tracking-tight">SecureLife</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {activeTab === 'public' ? (
            <>
              <a href="#" className="text-primary font-semibold border-b-2 border-primary pb-0.5 transition-all text-sm">Home</a>
              <a href="#plans-section" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Plans</a>
              <a href="#" onClick={(e) => { e.preventDefault(); onOpenQuote(); }} className="text-on-surface-variant hover:text-primary transition-colors text-sm">Get a Quote</a>
            </>
          ) : (
            <>
              <span className="text-on-surface-variant text-sm">CRM Portal</span>
              {/* Role switcher */}
              <div className="flex items-center gap-2 bg-surface-container px-3 py-1.5 rounded-full border border-outline-variant">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">person</span>
                <select
                  value={activeRole}
                  onChange={e => setActiveRole(e.target.value as UserRole)}
                  className="text-sm font-semibold text-trust-blue-deep bg-transparent border-none outline-none cursor-pointer"
                >
                  <option value="Admin">Admin</option>
                  <option value="Manager">Manager</option>
                  <option value="Advisor">Advisor</option>
                </select>
              </div>
            </>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {activeTab === 'public' ? (
            <>
              <button
                onClick={() => setActiveTab('crm')}
                className="text-sm text-on-surface-variant hover:text-primary transition-colors font-semibold"
              >
                CRM Login
              </button>
              <button
                onClick={onOpenQuote}
                className="btn-primary flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">edit_note</span>
                Get a Quote
              </button>
            </>
          ) : (
            <button
              onClick={() => setActiveTab('public')}
              className="text-sm text-on-surface-variant hover:text-primary transition-colors font-semibold flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              Public Site
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 -mr-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/30 rounded-full transition-colors min-h-[44px] min-w-[44px] active:scale-[0.95]"
        >
          <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant px-4 py-4 space-y-3">
          {activeTab === 'public' ? (
            <>
              <a href="#" className="block text-sm text-primary font-semibold py-2">Home</a>
              <a href="#plans-section" className="block text-sm text-on-surface-variant py-2">Plans</a>
              <button onClick={() => { onOpenQuote(); setMobileMenuOpen(false); }} className="block text-sm text-on-surface-variant py-2 w-full text-left">Get a Quote</button>
              <button onClick={() => { setActiveTab('crm'); setMobileMenuOpen(false); }} className="w-full btn-primary mt-2">CRM Login</button>
            </>
          ) : (
            <>
              <button onClick={() => { setActiveTab('public'); setMobileMenuOpen(false); }} className="block text-sm text-on-surface-variant py-2">← Back to Public Site</button>
              <div className="flex items-center gap-2 py-2">
                <span className="text-sm text-on-surface-variant">Role:</span>
                <select value={activeRole} onChange={e => setActiveRole(e.target.value as UserRole)} className="text-sm font-semibold text-trust-blue-deep border border-outline-variant rounded px-2 py-1">
                  <option value="Admin">Admin</option>
                  <option value="Manager">Manager</option>
                  <option value="Advisor">Advisor</option>
                </select>
              </div>
            </>
          )}
        </div>
      )}
    </header>
  );
}
