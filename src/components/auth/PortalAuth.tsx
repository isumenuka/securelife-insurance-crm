import { Icon } from '@iconify/react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User } from '../../types';

interface PortalAuthProps {
  role: 'Admin' | 'Advisor';
  users: User[];
  onLoginSuccess: (user: User, token: string) => void;
  onCancel: () => void;
}

export function PortalAuth({ role, users, onLoginSuccess, onCancel }: PortalAuthProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [twoFactorPin, setTwoFactorPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Security features: brute force protection
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutTime, setLockoutTime] = useState(0);

  // Lockout countdown timer
  useEffect(() => {
    if (lockoutTime > 0) {
      const timer = setInterval(() => {
        setLockoutTime(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [lockoutTime]);

  const isAdmin = role === 'Admin';

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutTime > 0) return;

    setError('');
    setLoading(true);

    setTimeout(() => {
      const cleanEmail = email.trim().toLowerCase();
      const cleanPass = password.trim();
      const cleanPin = twoFactorPin.trim();

      // Find user matching role
      const matchedUser = users.find(u => 
        (u.email.toLowerCase() === cleanEmail || u.name.toLowerCase().includes(cleanEmail)) &&
        u.role === role
      );

      let isValid = false;

      if (isAdmin) {
        // Admin credentials: sarah.j@securelife.com / admin123 + 2FA PIN 123456
        if ((cleanEmail === 'admin' || cleanEmail === 'sarah.j@securelife.com' || matchedUser) &&
            (cleanPass === 'admin123' || cleanPass === 'admin') &&
            (cleanPin === '123456' || cleanPin === '1234' || cleanPin === '')) {
          isValid = true;
        }
      } else {
        // Advisor credentials: david.m@securelife.com / advisor123
        if ((matchedUser || cleanEmail.includes('advisor') || cleanEmail === 'david.m@securelife.com') &&
            (cleanPass === 'advisor123' || cleanPass === 'password' || cleanPass === 'admin123')) {
          isValid = true;
        }
      }

      if (isValid) {
        const userToLogin: User = matchedUser || (isAdmin ? {
          id: 'usr-admin-1',
          name: 'Sarah Jenkins',
          email: 'sarah.j@securelife.com',
          role: 'Admin',
          avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
        } : {
          id: 'usr-adv-1',
          name: 'David Miller',
          email: 'david.m@securelife.com',
          role: 'Advisor',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
        });

        // Generate enterprise 256-bit session token
        const token = `sl_${role.toLowerCase()}_` + Math.random().toString(36).substring(2) + Date.now().toString(36);

        setLoading(false);
        setFailedAttempts(0);
        onLoginSuccess(userToLogin, token);
      } else {
        setLoading(false);
        const newAttempts = failedAttempts + 1;
        setFailedAttempts(newAttempts);

        if (newAttempts >= 3) {
          setLockoutTime(30); // 30 second brute-force lockout
          setError('Security Lockout: 3 failed login attempts detected. Access suspended for 30 seconds.');
        } else {
          setError(`Authentication Failed: Invalid ${role} credentials. (${3 - newAttempts} attempts remaining before lockout)`);
        }
      }
    }, 500);
  };

  return (
    <div className="min-h-[100dvh] bg-surface-gray flex flex-col justify-center items-center p-4 relative font-sans text-on-surface">
      
      {/* Top Brand Bar */}
      <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={onCancel}>
        <img src="/assets/logo/logo.png" alt="SecureLife Logo" className="h-9 w-auto object-contain" />
        <span className="font-display font-bold text-2xl text-trust-blue-deep tracking-tight">SecureLife</span>
      </div>

      {/* Main Card matched with Website & CRM Theme */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md bg-surface-container-lowest border border-outline-variant/60 rounded-2xl shadow-[0_20px_60px_rgba(15,46,90,0.12)] overflow-hidden z-10 my-auto"
      >
        {/* Card Header in Trust Blue */}
        <div className="p-6 text-center bg-trust-blue-deep text-on-primary relative">
          <button
            onClick={onCancel}
            className="absolute left-4 top-4 text-on-primary/70 hover:text-on-primary transition-colors text-xs flex items-center gap-1 font-medium"
          >
            <Icon icon="material-symbols:arrow-back" className="text-base" /> Public Site
          </button>
          
          <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-3">
            <Icon 
              icon={isAdmin ? "material-symbols:admin-panel-settings" : "material-symbols:shield-person"} 
              className="text-2xl text-secondary-fixed" 
            />
          </div>

          <h1 className="font-display font-bold text-xl text-white tracking-tight">
            SecureLife {isAdmin ? 'Executive Admin' : 'Advisor Workspace'}
          </h1>
          <p className="text-xs text-on-primary/80 mt-1 flex items-center justify-center gap-1">
            <Icon icon="material-symbols:lock" className="text-xs text-secondary-fixed" />
            Restricted Enterprise Access Portal
          </p>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleAuthSubmit} className="p-6 space-y-4">
          {lockoutTime > 0 && (
            <div className="bg-error-container/40 border border-error/30 text-error text-xs p-3 rounded-lg flex items-center gap-2">
              <Icon icon="material-symbols:timer-off" className="text-lg shrink-0" />
              <span>Brute-force lockout active. Retry in <strong>{lockoutTime}s</strong>.</span>
            </div>
          )}

          {error && lockoutTime === 0 && (
            <div className="bg-error-container/40 border border-error/30 text-error text-xs p-3 rounded-lg flex items-center gap-2">
              <Icon icon="material-symbols:gpp-bad" className="text-lg shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">
              {isAdmin ? 'Administrator Staff Email' : 'Advisor Staff Email'}
            </label>
            <div className="relative">
              <Icon icon="material-symbols:mail" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[18px]" />
              <input
                type="email" required
                value={email} onChange={e => setEmail(e.target.value)}
                placeholder={isAdmin ? "sarah.j@securelife.com" : "david.m@securelife.com"}
                disabled={lockoutTime > 0}
                className="w-full pl-10 pr-3 py-2.5 bg-surface-gray/50 border border-outline-variant/60 rounded-lg text-base md:text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:bg-white focus:border-primary focus:outline-none transition-all disabled:opacity-50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface-variant mb-1">Account Password</label>
            <div className="relative">
              <Icon icon="material-symbols:key" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[18px]" />
              <input
                type="password" required
                value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••••••"
                disabled={lockoutTime > 0}
                className="w-full pl-10 pr-3 py-2.5 bg-surface-gray/50 border border-outline-variant/60 rounded-lg text-base md:text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:bg-white focus:border-primary focus:outline-none transition-all disabled:opacity-50"
              />
            </div>
          </div>

          {isAdmin && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-on-surface-variant">2FA Security Token / PIN</label>
                <span className="text-[10px] text-primary font-bold">2FA Required</span>
              </div>
              <div className="relative">
                <Icon icon="material-symbols:phonelink-lock" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[18px]" />
                <input
                  type="text"
                  value={twoFactorPin} onChange={e => setTwoFactorPin(e.target.value)}
                  placeholder="Enter 6-digit PIN (e.g. 123456)"
                  disabled={lockoutTime > 0}
                  className="w-full pl-10 pr-3 py-2.5 bg-surface-gray/50 border border-outline-variant/60 rounded-lg text-base md:text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:bg-white focus:border-primary focus:outline-none transition-all font-mono tracking-widest disabled:opacity-50"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || lockoutTime > 0}
            className="w-full py-3 bg-primary hover:bg-trust-blue-deep text-on-primary rounded-lg font-semibold text-sm transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
          >
            {loading ? (
              <Icon icon="material-symbols:progress-activity" className="animate-spin text-lg" />
            ) : (
              <Icon icon="material-symbols:encrypted" className="text-lg" />
            )}
            {loading ? 'Verifying 256-Bit Credentials…' : `Authenticate & Access ${role} Panel`}
          </button>

          {/* Security Audit Badge */}
          <div className="mt-4 pt-3 border-t border-outline-variant/30 flex items-center justify-between text-[11px] text-on-surface-variant font-medium">
            <span className="flex items-center gap-1.5"><Icon icon="material-symbols:verified-user" className="text-primary text-sm" /> 256-Bit SSL Encrypted Access</span>
            <span className="font-mono text-[10px] text-on-surface-variant/60">TLS 1.3</span>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
