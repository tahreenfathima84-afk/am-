import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { GALLERY } from '@/data/content';
import { SectionHeading, staggerParent, staggerChild } from '../ui/Primitives';

export const Gallery: React.FC = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title={
            <>
              Power in <span className="text-gradient-blue">Action</span>
            </>
          }
          subtitle="A glimpse of our installations, repairs and service work across Bengaluru — from rooftop solar to industrial UPS systems."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {GALLERY.map((item, i) => (
            <motion.button
              key={item.title + i}
              variants={staggerChild}
              onClick={() => setLightbox(i)}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`group relative overflow-hidden rounded-2xl shadow-premium ring-1 ring-primary-100/40 ${
                i === 0 || i === 5 ? 'col-span-2 row-span-1 sm:row-span-2' : ''
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  i === 0 || i === 5 ? 'h-48 sm:h-full' : 'h-40 sm:h-48'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
                <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-600">
                  {item.category}
                </span>
                <p className="mt-1.5 text-sm font-semibold text-white">{item.title}</p>
              </div>
              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4 text-primary-600" />
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-4 backdrop-blur"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl overflow-hidden rounded-3xl"
            >
              <img
                src={GALLERY[lightbox].image}
                alt={GALLERY[lightbox].title}
                className="max-h-[80vh] w-full object-contain"
              />
              <div className="bg-white p-4 text-center">
                <p className="font-bold text-ink">{GALLERY[lightbox].title}</p>
                <p className="text-sm text-slate2">{GALLERY[lightbox].category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
