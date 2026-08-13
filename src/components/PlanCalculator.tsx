import { Icon } from '@iconify/react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { InsurancePlan } from '../types';

interface PlanCalculatorProps {
  plans: InsurancePlan[];
  onSelectRecommendedPlan: (plan: InsurancePlan) => void;
}

export function PlanCalculator({ plans, onSelectRecommendedPlan }: PlanCalculatorProps) {
  const [age, setAge] = useState(30);
  const [coverage, setCoverage] = useState(250000);
  const [recommended, setRecommended] = useState<InsurancePlan | null>(null);
  const [calculated, setCalculated] = useState(false);

  const handleCalculate = () => {
    const eligible = plans.filter(p => age >= p.minAge && age <= p.maxAge && p.maxCoverage >= coverage);
    eligible.sort((a, b) => a.monthlyPremium - b.monthlyPremium);
    setRecommended(eligible[0] || null);
    setCalculated(true);
  };

  return (
    <section id="calculator-section" className="py-20 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-4 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary-fixed text-primary px-3 py-1.5 rounded-full text-xs font-semibold mb-4">
            <Icon icon="material-symbols:calculate" className="text-[16px]" />
            Instant Rate Calculator
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-trust-blue-deep mb-3">
            See Your Exact Monthly Cost
          </h2>
          <p className="text-lg text-on-surface-variant max-w-xl mx-auto">
            Set your age and target coverage payout below to check available plans instantly.
          </p>
        </motion.div>

        {/* Calculator Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="max-w-3xl mx-auto bg-surface-container-lowest rounded-2xl shadow-ambient border border-outline-variant/20 overflow-hidden"
        >
          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
              {/* Age Slider */}
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-4">
                  Your Age
                </label>
                <div className="flex items-end justify-between mb-4">
                  <span className="font-display font-bold text-5xl text-trust-blue-deep leading-none">{age}</span>
                  <span className="text-sm font-medium text-on-surface-variant mb-1">years old</span>
                </div>
                <input
                  type="range" min={18} max={75} value={age}
                  onChange={e => { setAge(Number(e.target.value)); setCalculated(false); }}
                  className="w-full h-3 bg-surface-gray rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: '#003874' }}
                />
                <div className="flex justify-between text-xs font-medium text-on-surface-variant/70 mt-3">
                  <span>18</span><span>75</span>
                </div>
              </div>

              {/* Coverage Slider */}
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-4">
                  Desired Coverage
                </label>
                <div className="flex items-end justify-between mb-4">
                  <span className="font-display font-bold text-5xl text-trust-blue-deep leading-none">
                    ${(coverage / 1000).toFixed(0)}k
                  </span>
                  <span className="text-sm font-medium text-on-surface-variant mb-1">coverage</span>
                </div>
                <input
                  type="range" min={50000} max={1000000} step={50000} value={coverage}
                  onChange={e => { setCoverage(Number(e.target.value)); setCalculated(false); }}
                  className="w-full h-3 bg-surface-gray rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: '#003874' }}
                />
                <div className="flex justify-between text-xs font-medium text-on-surface-variant/70 mt-3">
                  <span>$50k</span><span>$1M</span>
                </div>
              </div>
            </div>

            {/* Calculate Button */}
            <div className="mt-8 text-center">
              <button
                onClick={handleCalculate}
                className="btn-primary inline-flex items-center gap-2 px-10 py-4 text-base"
              >
                <Icon icon="material-symbols:search" />
                Find My Plan
              </button>
            </div>

            {/* Result */}
            {calculated && (
              <div className="mt-8 border-t border-outline-variant pt-6">
                {recommended ? (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 bg-secure-teal-light rounded-xl p-5 border border-secondary/20">
                    <div className="w-12 h-12 bg-secondary text-on-secondary rounded-xl flex items-center justify-center shrink-0">
                      <Icon icon="material-symbols:verified" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">Best Match Found</p>
                      <h3 className="font-display font-bold text-lg text-trust-blue-deep">{recommended.name}</h3>
                      <p className="text-sm text-on-surface-variant">
                        {recommended.tier} Plan · ${recommended.monthlyPremium}/month · Up to ${(recommended.maxCoverage / 1000).toFixed(0)}k coverage
                      </p>
                    </div>
                    <button
                      onClick={() => onSelectRecommendedPlan(recommended)}
                      className="btn-primary shrink-0 py-2.5 px-5"
                    >
                      Get Quote
                    </button>
                  </div>
                ) : (
                  <div className="bg-error-container rounded-xl p-5 border border-error/20 flex items-center gap-4">
                    <Icon icon="material-symbols:info" className="text-error" />
                    <div>
                      <p className="font-semibold text-on-error-container text-sm">No Matching Plan Found</p>
                      <p className="text-xs text-on-error-container/80 mt-0.5">
                        No current plans match age {age} with ${(coverage / 1000).toFixed(0)}k coverage. Please contact us for a custom quote.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom strip */}
          <div className="bg-surface-container-low px-8 py-4 flex items-center justify-between border-t border-outline-variant/30">
            <div className="flex items-center gap-5">
              {[
                { icon: 'bolt', text: 'Instant Results' },
                { icon: 'lock', text: 'No Commitment' },
                { icon: 'support-agent', text: 'Expert Backed' },
              ].map(({ icon, text }) => (
                <div key={text} className="hidden sm:flex items-center gap-1.5 text-xs text-on-surface-variant">
                  <Icon icon={`material-symbols:${icon}`} className="text-[16px] text-secondary" />
                  {text}
                </div>
              ))}
            </div>
            <p className="text-xs text-on-surface-variant">Results based on {plans.length} active plans</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
