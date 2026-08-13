import { Icon } from '@iconify/react';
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
            <Icon icon="material-symbols:verified-user" className="text-[16px]" />
            98.4% Claim Payout Rate · Over 250,000 Active Policies
          </motion.div>

          <motion.h1 variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="font-display font-bold text-[2.5rem] md:text-[3rem] leading-tight text-trust-blue-deep tracking-tight">
            Life Insurance<br className="hidden md:block" /> Without the Hassle
          </motion.h1>

          <motion.p variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="text-lg text-on-surface-variant leading-relaxed max-w-xl mx-auto md:mx-0">
            Clear policies, locked-in monthly rates, and no surprise fine print. Get your family covered in under 5 minutes with real support when you need it.
          </motion.p>

          <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="flex flex-col sm:flex-row gap-4 mt-2 justify-center md:justify-start">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              onClick={onOpenQuote}
              className="btn-primary flex items-center justify-center gap-2 text-base py-4"
            >
              <Icon icon="material-symbols:edit-note" className="text-[20px]" />
              Get a Free Quote
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              onClick={onGoToCalculator}
              className="btn-outline flex items-center justify-center gap-2 text-base py-4"
            >
              <Icon icon="material-symbols:calculate" className="text-[20px]" />
              Explore Plans
            </motion.button>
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
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="absolute -bottom-5 -left-4 bg-surface-container-lowest p-4 rounded-2xl shadow-interactive border border-outline-variant/30 flex items-center gap-3"
          >
            <div className="bg-secure-teal-light text-secondary p-2 rounded-full">
              <Icon icon="material-symbols:shield-person" />
            </div>
            <div>
              <p className="font-semibold text-sm text-trust-blue-deep">A+ Rated</p>
              <p className="text-xs text-on-surface-variant">Financial Strength</p>
            </div>
          </motion.div>

          {/* Floating stat */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="absolute -top-4 -right-4 bg-trust-blue-deep px-4 py-3 rounded-2xl shadow-interactive text-on-primary"
          >
            <p className="font-display font-bold text-2xl text-secondary-fixed">98%</p>
            <p className="text-xs text-on-primary/70">Claims Paid</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats bar with scroll-trigger */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={{
          hidden: { opacity: 0, y: 35 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.6,
              ease: "easeOut",
              staggerChildren: 0.12
            }
          }
        }}
        className="max-w-[1280px] mx-auto px-4 md:px-10 mt-16 relative z-10"
      >
        <div className="bg-trust-blue-deep rounded-2xl px-8 py-7 grid grid-cols-2 md:grid-cols-4 gap-6 text-center shadow-lg border border-white/10">
          {[
            { value: '2.5M+', label: 'Families Protected' },
            { value: '98%', label: 'Claims Paid' },
            { value: '50+', label: 'Years Experience' },
            { value: '24/7', label: 'Support Access' },
          ].map(({ value, label }) => (
            <motion.div
              key={label}
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1 }
              }}
              whileHover={{ scale: 1.08, y: -2 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
              className="flex flex-col gap-1 cursor-default py-1"
            >
              <span className="font-display font-bold text-3xl md:text-4xl text-secondary-fixed tracking-tight">{value}</span>
              <span className="text-xs md:text-sm text-on-primary/75 font-medium">{label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
