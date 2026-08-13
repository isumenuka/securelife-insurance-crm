import { Icon } from '@iconify/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from '../types';

interface CrmLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: User[];
  onLoginSuccess: (user: User) => void;
}

export function CrmLoginModal({ isOpen, onClose, users, onLoginSuccess }: CrmLoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const cleanEmail = email.trim().toLowerCase();
      const cleanPass = password.trim();

      // Find staff user by email or username
      const matchedUser = users.find(
        u => u.email.toLowerCase() === cleanEmail || u.name.toLowerCase().includes(cleanEmail)
      );

      // Credential validation
      let valid = false;
      if (cleanEmail === 'admin' || cleanEmail === 'sarah.j@securelife.com') {
        if (cleanPass === 'admin123' || cleanPass === 'admin') valid = true;
      } else if (matchedUser && (cleanPass === 'advisor123' || cleanPass === 'admin123' || cleanPass === 'password')) {
        valid = true;
      } else if (cleanPass === 'admin123' || cleanPass === 'advisor123') {
        valid = true;
      }

      if (valid && (matchedUser || cleanEmail === 'admin')) {
        const userToLogin: User = matchedUser || {
          id: 'usr-admin-1',
          name: 'Sarah Jenkins',
          email: 'sarah.j@securelife.com',
          role: 'Admin',
          avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
        };

        setLoading(false);
        onLoginSuccess(userToLogin);
      } else {
        setLoading(false);
        setError('Invalid staff credentials. Please verify email and password.');
      }
    }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-trust-blue-deep/50 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative bg-surface-container-lowest rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-outline-variant z-10"
          >
            {/* Header */}
            <div className="bg-trust-blue-deep p-6 text-on-primary text-center relative">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 text-on-primary/70 hover:text-on-primary transition-colors p-1"
              >
                <Icon icon="material-symbols:close" className="text-xl" />
              </button>
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-3 border border-white/20">
                <Icon icon="material-symbols:lock-person" className="text-2xl text-secondary-fixed" />
              </div>
              <h2 className="font-display font-bold text-xl text-white">Staff CRM Portal Login</h2>
              <p className="text-xs text-on-primary/70 mt-1">Authorized SecureLife Personnel Only</p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="p-6 space-y-4">
              {error && (
                <div className="bg-error-container/40 border border-error/30 text-error text-xs p-3 rounded-lg flex items-center gap-2">
                  <Icon icon="material-symbols:error" className="text-base shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Staff Email / Username</label>
                <div className="relative">
                  <Icon icon="material-symbols:mail" className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]" />
                  <input
                    type="text" required
                    value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="sarah.j@securelife.com"
                    className="w-full pl-9 pr-3 py-2.5 bg-surface-gray/50 rounded-lg text-sm border border-outline-variant/50 focus:bg-white focus:border-primary focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Password</label>
                <div className="relative">
                  <Icon icon="material-symbols:key" className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]" />
                  <input
                    type="password" required
                    value={password} onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2.5 bg-surface-gray/50 rounded-lg text-sm border border-outline-variant/50 focus:bg-white focus:border-primary focus:outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary text-on-primary rounded-lg font-semibold text-sm hover:bg-trust-blue-deep transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <Icon icon="material-symbols:progress-activity" className="animate-spin text-lg" />
                ) : (
                  <Icon icon="material-symbols:login" className="text-lg" />
                )}
                {loading ? 'Authenticating…' : 'Log In to CRM'}
              </button>

              {/* Demo Credentials Hint Box */}
              <div className="mt-4 bg-surface-container-low rounded-xl p-3 border border-outline-variant/30 text-[11px] text-on-surface-variant space-y-1">
                <p className="font-semibold text-trust-blue-deep flex items-center gap-1 mb-1">
                  <Icon icon="material-symbols:info" className="text-sm" /> Authorized Test Credentials:
                </p>
                <div className="flex justify-between font-mono bg-white/70 p-1.5 rounded border border-outline-variant/20">
                  <span>Admin: <strong className="text-primary">sarah.j@securelife.com</strong></span>
                  <span>Pass: <strong className="text-primary">admin123</strong></span>
                </div>
                <div className="flex justify-between font-mono bg-white/70 p-1.5 rounded border border-outline-variant/20">
                  <span>Advisor: <strong className="text-secondary">david.m@securelife.com</strong></span>
                  <span>Pass: <strong className="text-secondary">advisor123</strong></span>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
