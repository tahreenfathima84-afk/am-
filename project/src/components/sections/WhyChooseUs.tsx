import { motion } from 'framer-motion';
import {
  Award,
  BatteryCharging,
  Users,
  BadgeCheck,
  Clock,
  HardHat,
  IndianRupee,
  Layers,
  HeartPulse,
  Truck,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { WHY_CHOOSE, WHY_CHOOSE_POINTS } from '@/data/content';
import {
  SectionHeading,
  Reveal,
  AnimatedCounter,
  staggerParent,
  staggerChild,
  accentText,
  accentSoftBg,
} from '../ui/Primitives';

const ICONS: Record<string, LucideIcon> = {
  Award,
  BatteryCharging,
  Users,
  BadgeCheck,
  Clock,
  HardHat,
  IndianRupee,
  Layers,
  HeartPulse,
  Truck,
  Zap,
};

export const WhyChooseUs: React.FC = () => (
  <section className="relative overflow-hidden bg-cream py-24">
    <motion.div
      className="absolute -right-20 top-1/4 h-72 w-72 rounded-full bg-primary-100/40 blur-3xl"
      animate={{ y: [0, 30, 0] }}
      transition={{ duration: 12, repeat: Infinity }}
    />

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Why AM Enterprises"
        title={
          <>
            The Power of <span className="text-gradient-blue">Trust & Expertise</span>
          </>
        }
        subtitle="For over two decades, families and businesses across Bengaluru have trusted us for one simple reason — we do power right. Genuine products, honest advice, service that shows up."
      />

      {/* counters */}
      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
      >
        {WHY_CHOOSE.map((stat) => {
          const Icon = ICONS[stat.icon] ?? Award;
          return (
            <motion.div
              key={stat.label}
              variants={staggerChild}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group relative overflow-hidden rounded-3xl bg-white p-6 text-center shadow-premium ring-1 ring-primary-100/40 transition-shadow hover:shadow-premium-lg"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 transition-colors group-hover:bg-primary-100">
                <Icon className="h-7 w-7 text-primary-600" />
              </div>
              <p className="text-3xl font-bold text-ink sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-slate2">{stat.label}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* points */}
      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {WHY_CHOOSE_POINTS.map((point) => {
          const Icon = ICONS[point.icon] ?? BadgeCheck;
          return (
            <motion.div
              key={point.title}
              variants={staggerChild}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group flex gap-4 rounded-3xl bg-white p-6 shadow-premium ring-1 ring-primary-100/40 transition-shadow hover:shadow-premium-lg"
            >
              <div
                className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl ${accentSoftBg(
                  point.accent
                )} transition-transform group-hover:scale-110`}
              >
                <Icon className={`h-6 w-6 ${accentText(point.accent)}`} />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink">{point.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate2">{point.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  </section>
);
