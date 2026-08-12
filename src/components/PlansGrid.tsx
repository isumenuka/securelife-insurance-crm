import { motion } from 'framer-motion';
import { InsurancePlan } from '../types';

interface PlansGridProps {
  plans: InsurancePlan[];
  onOpenQuote: (plan: InsurancePlan) => void;
}

const TIER_CONFIG = {
  Basic: {
    icon: 'family_home',
    iconBg: 'bg-primary-fixed text-primary',
    recommended: false,
  },
  Gold: {
    icon: 'medical_services',
    iconBg: 'bg-secure-teal-light text-secondary',
    recommended: true,
  },
  Premium: {
    icon: 'savings',
    iconBg: 'bg-surface-container-high text-trust-blue-deep',
    recommended: false,
  },
};

export function PlansGrid({ plans, onOpenQuote }: PlansGridProps) {
  return (
    <section id="plans-section" className="py-20 bg-surface-gray">
      <div className="max-w-[1280px] mx-auto px-4 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-trust-blue-deep mb-4">
            Choose Your Protection
          </h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            Find the perfect plan for your lifestyle. All plans are available for individuals aged 18–65.
          </p>
        </div>

        {/* Plans Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
        >
          {plans.map((plan) => {
            const cfg = TIER_CONFIG[plan.tier] || TIER_CONFIG.Basic;
            const isRecommended = plan.popular || cfg.recommended;

            return (
              <motion.div
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                key={plan.id}
                className={`relative flex flex-col bg-surface-container-lowest rounded-2xl p-8 shadow-ambient transition-all duration-300 hover:shadow-interactive ${
                  isRecommended
                    ? 'border-2 border-secondary md:-translate-y-4 z-10'
                    : 'border border-outline-variant/20'
                }`}
              >
                {/* Recommended badge */}
                {isRecommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary text-xs font-semibold px-4 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}

                {/* Icon */}
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-6 ${cfg.iconBg}`}>
                  <span className="material-symbols-outlined filled">{cfg.icon}</span>
                </div>

                {/* Plan Name & Tier */}
                <div className="mb-2">
                  <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">{plan.tier} Plan</span>
                  <h3 className="font-display font-bold text-xl text-trust-blue-deep mt-1">{plan.name}</h3>
                  <p className="text-sm text-on-surface-variant mt-1 h-10">{plan.tagline}</p>
                </div>

                {/* Pricing */}
                <div className="mt-4 mb-6 pb-6 border-b border-surface-variant">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-bold text-3xl text-primary">
                      ${plan.monthlyPremium}
                    </span>
                    <span className="text-sm text-on-surface-variant">/month</span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Up to ${(plan.maxCoverage / 1000).toFixed(0)}k coverage · Ages {plan.minAge}–{plan.maxAge}
                  </p>
                </div>

                {/* Features */}
                <ul className="flex-1 space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-on-surface">
                      <span className={`material-symbols-outlined text-[20px] shrink-0 filled ${isRecommended ? 'text-secondary' : 'text-success-green'}`}>
                        check_circle
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => onOpenQuote(plan)}
                  className={`w-full py-3 rounded-lg font-semibold text-sm transition-all mt-auto ${
                    isRecommended
                      ? 'bg-primary text-on-primary hover:bg-trust-blue-deep shadow-interactive'
                      : 'border-2 border-primary text-primary hover:bg-primary-fixed/60'
                  }`}
                >
                  Select {plan.tier}
                </button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Disclaimer */}
        <div className="mt-14 text-center max-w-3xl mx-auto border-t border-outline-variant pt-8">
          <p className="text-sm text-on-surface-variant">
            All plans require medical underwriting. Coverage limits and premiums may vary based on health status and age at application.
            Eligibility is strictly between ages 18 and 65.
          </p>
        </div>
      </div>
    </section>
  );
}
