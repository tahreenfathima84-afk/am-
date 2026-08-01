import { motion } from 'framer-motion';
import { Star, ShieldCheck, ArrowRight, Check } from 'lucide-react';
import { FEATURED_PRODUCTS } from '@/data/content';
import {
  SectionHeading,
  Reveal,
  staggerParent,
  staggerChild,
  RippleButton,
} from '../ui/Primitives';
import { WHATSAPP_LINK } from '@/data/content';

export const FeaturedProducts: React.FC = () => (
  <section id="products" className="relative overflow-hidden bg-white py-24">
    <motion.div
      className="absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-accent-100/30 blur-3xl"
      animate={{ opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 8, repeat: Infinity }}
    />

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Featured Products"
        title={
          <>
            Best-Sellers, <span className="text-gradient-gold">Hand-Picked for You</span>
          </>
        }
        subtitle="Genuine products from top brands, competitively priced, with full manufacturer warranty. Old-battery exchange available on all battery products."
      />

      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURED_PRODUCTS.map((p) => (
          <motion.div
            key={p.name}
            variants={staggerChild}
            whileHover={{ y: -10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-premium ring-1 ring-primary-100/40 transition-shadow hover:shadow-premium-lg"
          >
            {/* image */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              <span className="absolute left-3 top-3 rounded-full gradient-blue-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-glow-gold">
                {p.badge}
              </span>
              <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-ink backdrop-blur">
                <Star className="h-3 w-3 text-accent-500" fill="currentColor" />
                {p.rating}
              </span>
            </div>

            {/* body */}
            <div className="flex flex-1 flex-col p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-500">
                {p.category}
              </span>
              <h3 className="mt-1 text-lg font-bold text-ink">{p.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate2">{p.desc}</p>

              {/* specs */}
              <ul className="mt-4 grid grid-cols-2 gap-1.5">
                {p.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-1.5 text-xs text-slate2">
                    <Check className="h-3.5 w-3.5 flex-shrink-0 text-secondary-500" />
                    {spec}
                  </li>
                ))}
              </ul>

              {/* price + cta */}
              <div className="mt-5 flex items-end justify-between border-t border-primary-100/50 pt-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-ink">{p.price}</span>
                    {p.oldPrice && (
                      <span className="text-sm text-slate2 line-through">{p.oldPrice}</span>
                    )}
                  </div>
                  <span className="flex items-center gap-1 text-xs text-secondary-600">
                    <ShieldCheck className="h-3.5 w-3.5" /> {p.warranty} warranty
                  </span>
                </div>
                <RippleButton
                  href={WHATSAPP_LINK}
                  className="rounded-xl gradient-blue-green px-4 py-2.5 text-xs font-semibold text-white shadow-premium transition-transform group-hover:scale-105"
                >
                  Enquire <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </RippleButton>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <Reveal delay={0.2} className="mt-10 text-center">
        <p className="text-sm text-slate2">
          Prices are indicative and may vary by model and availability. Old-battery exchange
          value extra. Visit our store or call for the best current price.
        </p>
      </Reveal>
    </div>
  </section>
);
