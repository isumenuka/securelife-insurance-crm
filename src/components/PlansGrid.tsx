import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';
import { InsurancePlan } from '../types';

interface PlansGridProps {
  plans: InsurancePlan[];
  onOpenQuote: (plan: InsurancePlan) => void;
}

const TIER_CONFIG = {
  Basic: {
    icon: 'shield',
    iconBg: 'bg-primary-fixed text-primary',
    recommended: false,
  },
  Gold: {
    icon: 'medical-services',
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <h2 className="font-display font-bold text-3xl md:text-4xl text-trust-blue-deep mb-4">
            Simple, Transparent Plans
          </h2>
          <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
            Choose the right coverage level for your stage in life. Guaranteed monthly premiums with zero hidden fees.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
        >
          {plans.map((plan) => {
            const cfg = TIER_CONFIG[plan.tier] || TIER_CONFIG.Basic;
            const isRecommended = plan.popular || cfg.recommended;

            return (
              <motion.div
                variants={{ hidden: { opacity: 0, y: 25 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                key={plan.id}
                className={`relative flex flex-col bg-surface-container-lowest rounded-2xl p-8 shadow-ambient transition-all duration-300 hover:shadow-interactive ${
                  isRecommended
                    ? 'border-2 border-secondary md:-translate-y-4 z-10'
                    : 'border border-outline-variant/20'
                }`}
              >
                {/* Recommended badge */}
                {isRecommended && (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary text-xs font-semibold px-4 py-1 rounded-full uppercase tracking-wider shadow-sm"
                  >
                    Most Popular
                  </motion.div>
                )}

                {/* Icon */}
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-6 ${cfg.iconBg}`}>
                  <Icon icon={`material-symbols:${cfg.icon}`} />
                </div>

                {/* Plan Name & Tier */}
                <div className="mb-2">
                  <h3 className="font-display font-bold text-xl text-trust-blue-deep mt-1">{plan.name}</h3>
                  <p className="text-sm text-on-surface-variant mt-1 h-10">{plan.tagline}</p>
                </div>

                {/* Pricing */}
                <div className="mt-4 mb-6 pb-6 border-b border-surface-variant">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-bold text-3xl text-primary">
                      ${plan.monthlyPremium}
                    </span>
                    <span className="text-sm text-on-surface-variant font-medium">/month</span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1 font-medium">
                    Up to ${(plan.maxCoverage / 1000).toFixed(0)}k total coverage
                  </p>
                </div>

                {/* Key parameters */}
                <div className="space-y-3 mb-8 flex-1">
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <Icon icon="material-symbols:badge" className="text-secondary text-base shrink-0" />
                    <span>Eligible Ages: <strong className="text-on-surface">{plan.minAge} - {plan.maxAge} years</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <Icon icon="material-symbols:schedule" className="text-secondary text-base shrink-0" />
                    <span>Guaranteed Term: <strong className="text-on-surface">{plan.policyTermYears} years locked rate</strong></span>
                  </div>

                  <p className="text-xs font-semibold text-trust-blue-deep pt-2">Includes:</p>
                  <ul className="space-y-2">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-on-surface">
                        <Icon icon="material-symbols:check-circle" className="text-secondary text-base shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  onClick={() => onOpenQuote(plan)}
                  className={`w-full py-3.5 rounded-lg font-semibold text-sm transition-all text-center flex items-center justify-center gap-2 ${
                    isRecommended
                      ? 'bg-secondary text-on-secondary hover:bg-secondary/90 shadow-md'
                      : 'bg-surface-gray hover:bg-surface-container text-primary border border-outline-variant/60'
                  }`}
                >
                  <Icon icon="material-symbols:edit-note" className="text-lg" />
                  Select {plan.name}
                </motion.button>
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
