import { motion } from 'framer-motion';
import { BRANDS } from '@/data/content';
import { SectionHeading } from '../ui/Primitives';

export const TrustedBrands: React.FC = () => {
  const doubled = [...BRANDS, ...BRANDS];

  return (
    <section className="relative bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Trusted Partners"
          title={
            <>
              We Power with <span className="text-gradient-blue">India's Best Brands</span>
            </>
          }
          subtitle="Authorised dealer and service partner for 18+ leading battery, UPS and inverter manufacturers. Every product is genuine, every warranty is honoured."
        />
      </div>

      {/* marquee */}
      <div className="relative mt-14 overflow-hidden mask-fade-x">
        <div className="flex w-max animate-marquee gap-5">
          {doubled.map((brand, i) => (
            <motion.div
              key={brand.name + i}
              whileHover={{ scale: 1.06, y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group flex h-28 w-52 flex-shrink-0 items-center justify-center rounded-2xl bg-white shadow-premium ring-1 ring-primary-100/50 transition-shadow hover:shadow-premium-lg"
            >
              <span
                className="text-xl font-bold tracking-tight transition-colors"
                style={{ color: brand.color }}
              >
                {brand.name}
              </span>
              <span className="absolute -bottom-1 left-1/2 h-1 w-0 -translate-x-1/2 rounded-full bg-accent-400 transition-all duration-300 group-hover:w-12" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* second row reverse */}
      <div className="relative mt-5 overflow-hidden mask-fade-x">
        <div className="flex w-max animate-marquee gap-5 [animation-direction:reverse]">
          {doubled.map((brand, i) => (
            <div
              key={'r' + brand.name + i}
              className="flex h-20 w-44 flex-shrink-0 items-center justify-center rounded-2xl bg-white/60 ring-1 ring-primary-100/30 backdrop-blur"
            >
              <span className="text-lg font-bold text-ink/40 transition-colors hover:text-ink/70">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
