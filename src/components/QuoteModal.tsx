import { Icon } from '@iconify/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InsurancePlan, Lead, User } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: InsurancePlan | null;
  plans: InsurancePlan[];
  advisors: User[];
  onAddLead: (lead: Lead) => void;
}

export function QuoteModal({ isOpen, onClose, selectedPlan, plans, advisors, onAddLead }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    desiredCoverage: selectedPlan ? String(selectedPlan.maxCoverage) : '',
    interestedPlanId: selectedPlan?.id || '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const randomAdvisor = advisors[Math.floor(Math.random() * advisors.length)];
    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      age: parseInt(formData.age) || 30,
      desiredCoverage: parseInt(formData.desiredCoverage) || 100000,
      interestedPlanId: formData.interestedPlanId || undefined,
      status: 'New',
      assignedAdvisorId: randomAdvisor?.id || 'usr-adv-1',
      notes: formData.notes || 'Submitted quote request from public website.',
      createdAt: new Date().toISOString(),
    };

    try {
      await onAddLead(newLead);
    } catch (err) {
      console.error('Failed submitting quote lead:', err);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({ fullName: '', email: '', phone: '', age: '', desiredCoverage: '', interestedPlanId: '', notes: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto min-h-[100dvh]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 bg-trust-blue-deep/50 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className="relative bg-surface-container-lowest rounded-2xl shadow-[0_20px_60px_rgba(15,46,90,0.2)] w-full max-w-2xl max-h-[85dvh] overflow-y-auto custom-scroll z-10 my-auto"
          >

            {/* Header */}
        <div className="flex items-center justify-between px-8 pt-8 pb-6 border-b border-outline-variant">
          <div>
            <h2 className="font-display font-bold text-2xl text-trust-blue-deep">Get Your Free Custom Quote</h2>
            <p className="text-sm text-on-surface-variant mt-1">
              {selectedPlan ? `Getting a quote for ${selectedPlan.name}` : 'Tell us what you need and we will handle the rest'}
            </p>
          </div>
          <button onClick={handleClose} className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-lg hover:bg-surface-container">
            <Icon icon="material-symbols:close" />
          </button>
        </div>

        {submitted ? (
          /* Success state */
          <div className="px-8 py-10 text-center">
            <div className="w-16 h-16 bg-secure-teal-light rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon icon="material-symbols:check-circle" className="text-secondary text-3xl" />
            </div>
            <h3 className="font-display font-bold text-xl text-trust-blue-deep mb-2">Quote Request Received!</h3>
            <p className="text-on-surface-variant text-sm mb-4">
              Thank you, <strong>{formData.fullName}</strong>! Your application has been successfully submitted to SecureLife Insurance PLC.
            </p>
            <div className="bg-surface-container-low rounded-xl p-4 text-left mb-6 border border-outline-variant/30 space-y-3">
              <div className="flex justify-between items-center text-xs font-semibold text-trust-blue-deep border-b border-outline-variant/30 pb-2">
                <span>Application Reference Number</span>
                <span className="font-mono text-primary font-bold">#SL-{Date.now().toString().slice(-5)}</span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Your request has been routed to a <strong>Dedicated Financial Advisor</strong> who will review your coverage requirements.
              </p>
              <div className="space-y-1.5 pt-1">
                {[
                  'Application details received and verified',
                  'Senior Advisor assigned to review your coverage',
                  'Custom policy quote delivered to your email within 24 hours'
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-on-surface">
                    <span className="w-4 h-4 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-[10px] font-bold shrink-0">{i + 1}</span>
                    {s}
                  </div>
                ))}
              </div>
            </div>
            <button onClick={handleClose} className="btn-primary">Done</button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="px-8 py-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-on-surface-variant" htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName" name="fullName" type="text" required
                  value={formData.fullName} onChange={handleChange}
                  placeholder="John Doe"
                  className="input-field"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-on-surface-variant" htmlFor="email">Email Address *</label>
                <input
                  id="email" name="email" type="email" required
                  value={formData.email} onChange={handleChange}
                  placeholder="john.doe@gmail.com"
                  className="input-field"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-on-surface-variant" htmlFor="phone">Phone Number</label>
                <input
                  id="phone" name="phone" type="tel"
                  value={formData.phone} onChange={handleChange}
                  placeholder="(555) 123-4567"
                  className="input-field"
                />
              </div>

              {/* Age */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-on-surface-variant" htmlFor="age">Age *</label>
                <input
                  id="age" name="age" type="number" min="18" max="75" required
                  value={formData.age} onChange={handleChange}
                  placeholder="35"
                  className="input-field"
                />
              </div>

              {/* Plan */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-on-surface-variant" htmlFor="interestedPlanId">Preferred Plan</label>
                <select
                  id="interestedPlanId" name="interestedPlanId"
                  value={formData.interestedPlanId} onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Not sure / recommend me</option>
                  {plans.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.tier})</option>
                  ))}
                </select>
              </div>

              {/* Coverage */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-on-surface-variant" htmlFor="desiredCoverage">Desired Coverage ($)</label>
                <input
                  id="desiredCoverage" name="desiredCoverage" type="number" min="10000"
                  value={formData.desiredCoverage} onChange={handleChange}
                  placeholder="250000"
                  className="input-field"
                />
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-on-surface-variant" htmlFor="notes">Tell us about your needs (optional)</label>
              <textarea
                id="notes" name="notes" rows={3}
                value={formData.notes} onChange={handleChange}
                placeholder="E.g., I'm looking to cover my mortgage and provide for my children's education..."
                className="w-full p-5 rounded-xl bg-surface-gray/80 text-sm border-none shadow-[inset_0_1px_3px_rgba(15,46,90,0.04)] focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all resize-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3 items-start">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed py-4"
              >
                {loading ? (
                  <Icon icon="material-symbols:progress-activity" className="animate-spin text-[20px]" />
                ) : (
                  <Icon icon="material-symbols:arrow-forward" className="text-[20px]" />
                )}
                {loading ? 'Submitting…' : 'Get My Free Quote'}
              </button>
              <p className="flex items-center gap-1.5 text-xs text-on-surface-variant self-center">
                <Icon icon="material-symbols:lock" className="text-success-green text-sm" />
                Your information is secure and encrypted.
              </p>
            </div>
          </form>
        )}

        {/* Sidebar info (bottom strip) */}
        {!submitted && (
          <div className="bg-trust-blue-deep rounded-b-2xl px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-on-primary/80">Need immediate help?</p>
              <p className="font-display font-bold text-lg text-on-primary">1-800-555-LIFE</p>
            </div>
            <p className="text-xs text-on-primary/60">Available Mon–Fri, 8am–8pm EST</p>
          </div>
        )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
