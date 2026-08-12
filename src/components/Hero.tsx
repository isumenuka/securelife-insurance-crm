import { motion } from 'framer-motion';

interface HeroProps {
  onOpenQuote: () => void;
  onGoToCalculator: () => void;
}

export function Hero({ onOpenQuote, onGoToCalculator }: HeroProps) {
  return (
    <section className="relative pt-20 pb-28 overflow-hidden bg-surface-container-low">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-secure-teal-light/50 to-transparent opacity-70 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 md:px-10 relative z-10 flex flex-col md:flex-row items-center gap-12">

        {/* Left: Copy */}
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
          className="w-full md:w-1/2 flex flex-col gap-6 text-center md:text-left"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="inline-flex items-center gap-2 bg-secure-teal-light text-secondary px-3 py-1.5 rounded-full text-xs font-semibold self-center md:self-start border border-secondary/20">
            <span className="material-symbols-outlined text-[16px] filled">verified_user</span>
            A+ Rated — Trusted by 2.5M+ Families
          </motion.div>

          <motion.h1 variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="font-display font-bold text-[2.5rem] md:text-[3rem] leading-tight text-trust-blue-deep tracking-tight">
            Protecting What<br className="hidden md:block" /> Matters Most
          </motion.h1>

          <motion.p variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="text-lg text-on-surface-variant leading-relaxed max-w-xl mx-auto md:mx-0">
            Secure your family's future with modern, reliable life insurance tailored to your unique journey. Professional trust meets approachable security.
          </motion.p>

          <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="flex flex-col sm:flex-row gap-4 mt-2 justify-center md:justify-start">
            <button
              onClick={onOpenQuote}
              className="btn-primary flex items-center justify-center gap-2 text-base py-4"
            >
              <span className="material-symbols-outlined text-[20px]">edit_note</span>
              Get a Free Quote
            </button>
            <button
              onClick={onGoToCalculator}
              className="btn-outline flex items-center justify-center gap-2 text-base py-4"
            >
              <span className="material-symbols-outlined text-[20px]">calculate</span>
              Explore Plans
            </button>
          </motion.div>

          {/* Trust badges */}
          <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="flex flex-wrap items-center gap-4 justify-center md:justify-start mt-2">
            {[
              { icon: 'shield_person', label: 'A+ Rated' },
              { icon: 'support_agent', label: '24/7 Support' },
              { icon: 'verified', label: '98% Claims Paid' },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 text-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary text-[18px] filled">{icon}</span>
                {label}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Image + floating badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full md:w-1/2 relative"
        >
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-ambient bg-surface-container">
            <img
              src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80"
              alt="Happy diverse family"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1543486958-d783bfbf7f8e?w=800&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-trust-blue-deep/10 to-transparent" />
          </div>

          {/* Floating A+ badge */}
          <div className="absolute -bottom-5 -left-4 bg-surface-container-lowest p-4 rounded-2xl shadow-interactive border border-outline-variant/30 flex items-center gap-3">
            <div className="bg-secure-teal-light text-secondary p-2 rounded-full">
              <span className="material-symbols-outlined filled">shield_person</span>
            </div>
            <div>
              <p className="font-semibold text-sm text-trust-blue-deep">A+ Rated</p>
              <p className="text-xs text-on-surface-variant">Financial Strength</p>
            </div>
          </div>

          {/* Floating stat */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="absolute -top-4 -right-4 bg-trust-blue-deep px-4 py-3 rounded-2xl shadow-interactive text-on-primary"
          >
            <p className="font-display font-bold text-2xl text-secondary-fixed">98%</p>
            <p className="text-xs text-on-primary/70">Claims Paid</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats bar */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-10 mt-16 relative z-10">
        <div className="bg-trust-blue-deep rounded-2xl px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '2.5M+', label: 'Families Protected' },
            { value: '98%', label: 'Claims Paid' },
            { value: '50+', label: 'Years Experience' },
            { value: '24/7', label: 'Support Access' },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col gap-1">
              <span className="font-display font-bold text-3xl text-secondary-fixed">{value}</span>
              <span className="text-sm text-on-primary/70 font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
