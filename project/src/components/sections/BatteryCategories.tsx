import { motion } from 'framer-motion';
import {
  Car,
  Bike,
  Truck,
  Bus,
  Tractor,
  BatteryCharging,
  BatteryFull,
  Sun,
  ArrowUpRight,
} from 'lucide-react';
import { BATTERY_CATEGORIES } from '@/data/content';
import { SectionHeading, Reveal, staggerParent, staggerChild } from '../ui/Primitives';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Car,
  Bike,
  Truck,
  Bus,
  Tractor,
  BatteryCharging,
  BatteryFull,
  Sun,
};

export const BatteryCategories: React.FC = () => (
  <section id="batteries" className="relative bg-cream py-24">
    {/* decorative shapes */}
    <motion.div
      className="absolute right-0 top-20 h-64 w-64 rounded-full bg-primary-100/40 blur-3xl"
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 10, repeat: Infinity }}
    />

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Battery Categories"
        title={
          <>
            A Battery for Every <span className="text-gradient-blue">Engine & Machine</span>
          </>
        }
        subtitle="From a 100cc bike to a 16-wheeler truck, from home inverters to solar plants — we stock genuine batteries for every need, fresh stock with full warranty."
      />

      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {BATTERY_CATEGORIES.map((cat) => {
          const Icon = ICONS[cat.icon] ?? Car;
          return (
            <motion.div
              key={cat.name}
              variants={staggerChild}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-premium ring-1 ring-primary-100/40 transition-shadow hover:shadow-premium-lg"
            >
              {/* image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
                <span className="absolute right-3 top-3 rounded-full bg-accent-500/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                  {cat.tag}
                </span>
                <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 shadow-premium">
                  <Icon className="h-5 w-5 text-primary-600" />
                </div>
              </div>
              {/* content */}
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-ink">{cat.name}</h3>
                  <ArrowUpRight className="h-4 w-4 text-slate2 transition-colors group-hover:text-primary-600" />
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate2">{cat.desc}</p>
                <div className="mt-4 flex items-center justify-between border-t border-primary-100/50 pt-3">
                  <span className="text-xs text-slate2">Starting from</span>
                  <span className="text-lg font-bold text-gradient-blue">{cat.price}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <Reveal delay={0.2} className="mt-10 text-center">
        <p className="text-sm text-slate2">
          Need help choosing? Try our{' '}
          <a href="#advisor" className="font-semibold text-primary-600 underline-offset-2 hover:underline">
            AI Battery Advisor
          </a>{' '}
          or call us at{' '}
          <a href="tel:9901152967" className="font-semibold text-primary-600">
            9901152967
          </a>
        </p>
      </Reveal>
    </div>
  </section>
);
