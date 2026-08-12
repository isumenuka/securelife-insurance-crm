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
    await new Promise(r => setTimeout(r, 600));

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
      assignedAdvisorId: randomAdvisor?.id || '',
      notes: formData.notes,
      createdAt: new Date().toISOString(),
    };

    onAddLead(newLead);
    setLoading(false);
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({ fullName: '', email: '', phone: '', age: '', desiredCoverage: '', interestedPlanId: '', notes: '' });
    onClose();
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
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute inset-0 bg-trust-blue-deep/40 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className="relative bg-surface-container-lowest rounded-2xl shadow-[0_20px_60px_rgba(15,46,90,0.2)] w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-scroll z-10"
          >

            {/* Header */}
        <div className="flex items-center justify-between px-8 pt-8 pb-6 border-b border-outline-variant">
          <div>
            <h2 className="font-display font-bold text-2xl text-trust-blue-deep">Secure Your Future Today</h2>
            <p className="text-sm text-on-surface-variant mt-1">
              {selectedPlan ? `Getting a quote for ${selectedPlan.name}` : 'Get a personalized free quote'}
            </p>
          </div>
          <button onClick={handleClose} className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-lg hover:bg-surface-container">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {submitted ? (
          /* Success state */
          <div className="px-8 py-12 text-center">
            <div className="w-16 h-16 bg-secure-teal-light rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-secondary text-3xl filled">check_circle</span>
            </div>
            <h3 className="font-display font-bold text-xl text-trust-blue-deep mb-2">Quote Request Received!</h3>
            <p className="text-on-surface-variant text-sm mb-6">
              Thank you, {formData.fullName}! Your request has been added to our CRM. An advisor will contact you at <strong>{formData.email}</strong> within 24 hours.
            </p>
            <div className="bg-surface-container-low rounded-xl p-4 text-left mb-6 border border-outline-variant/30">
              <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2">What happens next</p>
              {['Your lead is assigned to an advisor', 'Advisor reviews your profile & coverage needs', 'Personalized quote sent within 24 hours'].map((s, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-on-surface mt-2">
                  <span className="w-5 h-5 rounded-full bg-secondary text-on-secondary flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</span>
                  {s}
                </div>
              ))}
            </div>
            <button onClick={handleClose} className="btn-primary">Done</button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName" name="fullName" type="text" required
                  value={formData.fullName} onChange={handleChange}
                  placeholder="John Doe"
                  className="input-field"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="email">Email Address *</label>
                <input
                  id="email" name="email" type="email" required
                  value={formData.email} onChange={handleChange}
                  placeholder="john@example.com"
                  className="input-field"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="phone">Phone Number</label>
                <input
                  id="phone" name="phone" type="tel"
                  value={formData.phone} onChange={handleChange}
                  placeholder="(555) 123-4567"
                  className="input-field"
                />
              </div>

              {/* Age */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="age">Age *</label>
                <input
                  id="age" name="age" type="number" min="18" max="75" required
                  value={formData.age} onChange={handleChange}
                  placeholder="35"
                  className="input-field"
                />
              </div>

              {/* Plan */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="interestedPlanId">Preferred Plan</label>
                <select
                  id="interestedPlanId" name="interestedPlanId"
                  value={formData.interestedPlanId} onChange={handleChange}
                  className="input-field bg-surface-gray"
                >
                  <option value="">Not sure / recommend me</option>
                  {plans.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.tier})</option>
                  ))}
                </select>
              </div>

              {/* Coverage */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="desiredCoverage">Desired Coverage ($)</label>
                <input
                  id="desiredCoverage" name="desiredCoverage" type="number" min="10000"
                  value={formData.desiredCoverage} onChange={handleChange}
                  placeholder="250000"
                  className="input-field"
                />
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="notes">Tell us about your needs (optional)</label>
              <textarea
                id="notes" name="notes" rows={3}
                value={formData.notes} onChange={handleChange}
                placeholder="E.g., I'm looking to cover my mortgage and provide for my children's education..."
                className="w-full p-4 rounded-lg border border-outline-variant bg-surface-gray text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none transition-all resize-none"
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
                  <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>
                ) : (
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                )}
                {loading ? 'Submitting…' : 'Get My Free Quote'}
              </button>
              <p className="flex items-center gap-1.5 text-xs text-on-surface-variant self-center">
                <span className="material-symbols-outlined text-success-green text-sm filled">lock</span>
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
