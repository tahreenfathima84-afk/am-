import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { REVIEWS } from '@/data/content';
import { SectionHeading, Reveal } from '../ui/Primitives';

export const Reviews: React.FC = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % REVIEWS.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  const review = REVIEWS[active];

  return (
    <section id="reviews" className="relative overflow-hidden bg-cream py-24">
      <motion.div
        className="absolute left-10 bottom-10 h-72 w-72 rounded-full bg-accent-100/30 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Reviews"
          title={
            <>
              Loved by <span className="text-gradient-blue">Families & Businesses</span>
            </>
          }
          subtitle="50,000+ happy customers across Bengaluru. Here is what some of them have to say about AM Enterprises."
        />

        <Reveal delay={0.15}>
          <div
            className="relative mx-auto mt-12 max-w-3xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-premium-lg ring-1 ring-primary-100/40 sm:p-12">
              <Quote className="absolute right-8 top-8 h-16 w-16 text-primary-100" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* stars */}
                  <div className="flex gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-accent-500" fill="currentColor" />
                    ))}
                  </div>

                  <p className="mt-5 text-lg leading-relaxed text-ink sm:text-xl">
                    "{review.text}"
                  </p>

                  <div className="mt-6 flex items-center gap-4">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      loading="lazy"
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-primary-100"
                    />
                    <div>
                      <p className="font-bold text-ink">{review.name}</p>
                      <p className="text-sm text-slate2">{review.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* controls */}
              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-2">
                  {REVIEWS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === active ? 'w-8 gradient-blue-green' : 'w-2 bg-primary-100'
                      }`}
                      aria-label={`Review ${i + 1}`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActive((a) => (a - 1 + REVIEWS.length) % REVIEWS.length)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-primary-600 transition-colors hover:bg-primary-100"
                    aria-label="Previous review"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setActive((a) => (a + 1) % REVIEWS.length)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-primary-600 transition-colors hover:bg-primary-100"
                    aria-label="Next review"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* rating summary */}
        <Reveal delay={0.25}>
          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-2xl bg-white p-6 shadow-premium ring-1 ring-primary-100/40">
            <div className="text-center">
              <p className="text-3xl font-bold text-ink">4.9</p>
              <div className="mt-1 flex justify-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 text-accent-500" fill="currentColor" />
                ))}
              </div>
              <p className="mt-1 text-xs text-slate2">Average Rating</p>
            </div>
            <div className="hidden h-12 w-px bg-primary-100 sm:block" />
            <div className="text-center">
              <p className="text-3xl font-bold text-ink">5,000+</p>
              <p className="mt-1 text-xs text-slate2">Happy Customers</p>
            </div>
            <div className="hidden h-12 w-px bg-primary-100 sm:block" />
            <div className="text-center">
              <p className="text-3xl font-bold text-ink">20+</p>
              <p className="mt-1 text-xs text-slate2">Leading Brands</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
