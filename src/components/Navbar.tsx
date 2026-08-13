import { Icon } from '@iconify/react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, UserRole } from '../types';

interface NavbarProps {
  activeTab: 'public' | 'crm';
  setActiveTab: (tab: 'public' | 'crm') => void;
  activeRole: UserRole;
  currentUser: User | null;
  onLogout: () => void;
  onOpenQuote: () => void;
}

export function Navbar({ activeTab, setActiveTab, activeRole, currentUser, onLogout, onOpenQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant shadow-sm">
      <div className="flex justify-between items-center w-full px-4 md:px-10 max-w-[1280px] mx-auto h-16">

        {/* Brand */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('public')}>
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
            <div className="flex items-center gap-3">
              <span className="text-on-surface font-semibold text-sm">CRM Portal</span>
              <span className="text-xs bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-bold uppercase border border-primary/20">
                {activeRole} Mode
              </span>
            </div>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {activeTab === 'public' ? (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              onClick={onOpenQuote}
              className="btn-primary flex items-center gap-2"
            >
              <Icon icon="material-symbols:edit-note" className="text-[18px]" />
              Get a Quote
            </motion.button>
          ) : (
            <div className="flex items-center gap-3">
              {currentUser && (
                <div className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
                  <div className="w-7 h-7 rounded-full bg-trust-blue-deep text-white flex items-center justify-center font-bold text-[10px]">
                    {currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <span>{currentUser.name}</span>
                </div>
              )}
              <button
                onClick={onLogout}
                className="text-xs text-error hover:bg-error-container/20 border border-error/30 px-3 py-1.5 rounded-md font-semibold flex items-center gap-1 transition-colors"
              >
                <Icon icon="material-symbols:logout" className="text-[16px]" />
                Log Out
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 -mr-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/30 rounded-full transition-colors min-h-[44px] min-w-[44px] active:scale-[0.95]"
        >
          <Icon icon={`material-symbols:${mobileMenuOpen ? 'close' : 'menu'}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant px-4 py-4 space-y-3">
          {activeTab === 'public' ? (
            <>
              <a href="#" className="block text-sm text-primary font-semibold py-2">Home</a>
              <a href="#plans-section" className="block text-sm text-on-surface-variant py-2">Plans</a>
              <button onClick={() => { onOpenQuote(); setMobileMenuOpen(false); }} className="w-full btn-primary mt-2">Get a Quote</button>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between py-2 border-b border-outline-variant/30">
                <span className="text-sm font-semibold text-on-surface">{currentUser?.name} ({activeRole})</span>
                <button onClick={() => { onLogout(); setMobileMenuOpen(false); }} className="text-xs text-error font-semibold">Log Out</button>
              </div>
            </>
          )}
        </div>
      )}
    </header>
  );
}
