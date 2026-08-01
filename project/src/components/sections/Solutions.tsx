import { motion } from 'framer-motion';
import {
  Home,
  Briefcase,
  Factory,
  Server,
  Plug,
  Sun,
  Store,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { UPS_SOLUTIONS, INVERTER_SOLUTIONS, IMAGES } from '@/data/content';
import {
  SectionHeading,
  Reveal,
  staggerParent,
  staggerChild,
  accentText,
  accentSoftBg,
  accentGradient,
} from '../ui/Primitives';

const ICONS: Record<string, LucideIcon> = {
  Home,
  Briefcase,
  Factory,
  Server,
  Plug,
  Sun,
  Store,
};

const SolutionCard: React.FC<{
  name: string;
  desc: string;
  power: string;
  icon: string;
  accent: 'primary' | 'secondary' | 'accent';
}> = ({ name, desc, power, icon, accent }) => {
  const Icon = ICONS[icon] ?? Server;
  return (
    <motion.div
      variants={staggerChild}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-premium ring-1 ring-primary-100/40 transition-shadow hover:shadow-premium-lg"
    >
      <div
        className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${accentSoftBg(accent)}`}
      >
        <Icon className={`h-7 w-7 ${accentText(accent)}`} />
      </div>
      <h3 className="text-xl font-bold text-ink">{name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate2">{desc}</p>
      <div className="mt-4 flex items-center justify-between border-t border-primary-100/50 pt-4">
        <span className="text-xs uppercase tracking-wider text-slate2">Capacity</span>
        <span className={`text-sm font-bold ${accentText(accent)}`}>{power}</span>
      </div>
      <div
        className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${accentGradient(
          accent
        )} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20`}
      />
    </motion.div>
  );
};

export const UPSSolutions: React.FC = () => (
  <section id="ups" className="relative overflow-hidden bg-white py-24">
    <motion.div
      className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-primary-100/50 blur-3xl"
      animate={{ y: [0, 30, 0] }}
      transition={{ duration: 12, repeat: Infinity }}
    />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="UPS Solutions"
        title={
          <>
            Uninterruptible Power for <span className="text-gradient-blue">Every Need</span>
          </>
        }
        subtitle="From a single home UPS to a 200 kVA industrial system — we size, supply, install and maintain UPS systems that keep your world running when the grid fails."
      />

      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {UPS_SOLUTIONS.map((s) => (
          <SolutionCard key={s.name} {...s} />
        ))}
      </motion.div>

      {/* feature banner */}
      <Reveal delay={0.2}>
        <div className="mt-12 grid items-center gap-8 rounded-3xl gradient-mesh p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Online UPS for Critical Infrastructure
            </h3>
            <p className="mt-4 text-white/75">
              Double-conversion online UPS systems with zero transfer time — ideal for servers,
              data centres, medical equipment and precision manufacturing. We supply APC,
              Schneider, Eaton, Vertiv and Numeric systems with full commissioning and AMC.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-700 transition-transform hover:scale-105"
            >
              Get a UPS Quote <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/20">
            <img
              src={IMAGES.dataCenter}
              alt="Data centre UPS systems"
              loading="lazy"
              className="h-56 w-full object-cover"
            />
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export const InverterSolutions: React.FC = () => (
  <section id="inverters" className="relative overflow-hidden bg-cream py-24">
    <motion.div
      className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-secondary-100/50 blur-3xl"
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 14, repeat: Infinity }}
    />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Inverter & Solar"
        title={
          <>
            Inverters and Solar — <span className="text-gradient-blue">Power That Lasts</span>
          </>
        }
        subtitle="Pure sine wave inverters for homes, commercial inverters for businesses, and solar inverters that turn sunlight into savings. Installed, commissioned and maintained by experts."
      />

      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {INVERTER_SOLUTIONS.map((s) => (
          <SolutionCard key={s.name} {...s} />
        ))}
      </motion.div>

      {/* solar feature */}
      <Reveal delay={0.2}>
        <div className="mt-12 grid items-center gap-8 rounded-3xl bg-white p-8 shadow-premium ring-1 ring-secondary-100/40 lg:grid-cols-2 lg:p-12">
          <div className="order-2 overflow-hidden rounded-2xl lg:order-1">
            <img
              src={IMAGES.solarInstall1}
              alt="Rooftop solar installation"
              loading="lazy"
              className="h-56 w-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary-600">
              <Sun className="h-3.5 w-3.5" /> Solar Solutions
            </span>
            <h3 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
              End-to-End Rooftop Solar Installation
            </h3>
            <p className="mt-4 text-slate2">
              From site survey and system sizing to panels, inverters, batteries, mounting,
              wiring and net-metering — we handle your entire solar journey. Reduce your
              electricity bill and power your home or business with clean energy.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl gradient-blue-green px-5 py-3 text-sm font-semibold text-white shadow-premium transition-transform hover:scale-105"
            >
              Book Solar Consultation <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
