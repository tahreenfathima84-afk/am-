import { motion } from 'framer-motion';
import { Phone, ArrowRight, Package } from 'lucide-react';
import { AUTO_ELECTRICAL_PARTS, COMPANY } from '@/data/content';
import { SectionHeading, staggerParent, staggerChild, RippleButton } from '../ui/Primitives';

export const AutoElectricalParts: React.FC = () => {
  const waLink = (name: string) =>
    `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(`I am interested in: ${name}. Please share details and price.`)}`;

  return (
    <section id="auto-parts" className="relative overflow-hidden bg-cream py-24">
      <motion.div
        className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-accent-100/30 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Genuine Parts"
          title={
            <>
              Auto Electrical <span className="text-gradient-blue">Parts</span>
            </>
          }
          subtitle="Genuine and OEM-grade auto electrical parts for every vehicle. Starter motors, alternators, regulators, brushes, wiring and more — all in stock and ready to fit."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {AUTO_ELECTRICAL_PARTS.map((part) => (
            <motion.div
              key={part.name}
              variants={staggerChild}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-premium ring-1 ring-primary-100/40 transition-shadow hover:shadow-premium-lg"
            >
              <div className="relative h-32 overflow-hidden sm:h-40">
                <img
                  src={part.image}
                  alt={part.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
                <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-600">
                  <Package className="h-2.5 w-2.5" /> Part
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-sm font-bold text-ink sm:text-base">{part.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate2">{part.desc}</p>
                <p className="mt-2 text-[11px] font-semibold text-primary-500">
                  Fits: {part.compatible}
                </p>
                <div className="mt-auto flex gap-2 pt-3">
                  <RippleButton
                    href={waLink(part.name)}
                    className="flex-1 rounded-lg gradient-blue-green px-3 py-2 text-center text-xs font-semibold text-white shadow-premium"
                  >
                    Enquire <ArrowRight className="ml-1 inline h-3 w-3" />
                  </RippleButton>
                  <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="flex items-center justify-center rounded-lg bg-primary-50 px-3 py-2 text-primary-600 transition-colors hover:bg-primary-100"
                  >
                    <Phone className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
