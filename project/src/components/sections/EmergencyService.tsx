import { motion } from 'framer-motion';
import { Phone, Clock, MapPin, Check, Zap, Truck } from 'lucide-react';
import { EMERGENCY_SERVICE, COMPANY, IMAGES } from '@/data/content';
import { Reveal, RippleButton } from '../ui/Primitives';

export const EmergencyService: React.FC = () => (
  <section className="relative overflow-hidden py-24">
    {/* dark gradient background */}
    <div className="absolute inset-0 gradient-mesh" />
    <motion.div
      className="absolute right-10 top-10 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl"
      animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 6, repeat: Infinity }}
    />
    <motion.div
      className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-secondary-400/20 blur-3xl"
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 8, repeat: Infinity }}
    />

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* left */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent-300 ring-1 ring-white/20 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
              24×7 Emergency
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              {EMERGENCY_SERVICE.name}
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              {EMERGENCY_SERVICE.desc}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {EMERGENCY_SERVICE.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-white/85">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-secondary-500">
                    <Check className="h-3 w-3 text-white" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-8 flex flex-wrap gap-3">
              <RippleButton
                href={`tel:${COMPANY.phoneRaw}`}
                className="group rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-primary-700 shadow-premium-lg transition-transform hover:scale-105"
              >
                <Phone className="mr-1.5 h-4 w-4 transition-transform group-hover:rotate-12" />
                Call {COMPANY.phone}
              </RippleButton>
              <RippleButton
                href={`https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(
                  'Emergency! I need a doorstep battery service urgently.'
                )}`}
                className="rounded-xl bg-secondary-600 px-6 py-3.5 text-sm font-bold text-white shadow-premium transition-transform hover:scale-105"
              >
                <Truck className="mr-1.5 h-4 w-4" /> Emergency on WhatsApp
              </RippleButton>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/70">
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-accent-300" /> Open 24 Hours, 7 Days
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent-300" /> All Bengaluru
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-accent-300" /> Avg. response 40 min
              </span>
            </div>
          </Reveal>
        </div>

        {/* right visual */}
        <Reveal delay={0.2} className="relative hidden lg:block">
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="overflow-hidden rounded-3xl shadow-premium-lg ring-1 ring-white/20"
          >
            <img
              src={IMAGES.jumpStart}
              alt="Emergency battery jump start service"
              loading="lazy"
              className="h-[440px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -left-6 bottom-10 rounded-2xl glass px-5 py-4 shadow-premium-lg"
          >
            <p className="text-3xl font-bold text-gradient-blue">40 min</p>
            <p className="text-xs text-slate2">Average response time</p>
          </motion.div>
        </Reveal>
      </div>
    </div>
  </section>
);
