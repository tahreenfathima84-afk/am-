import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, MessageCircle } from 'lucide-react';
import { FAQS, WHATSAPP_LINK } from '@/data/content';
import { SectionHeading, Reveal } from '../ui/Primitives';

export const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-cream py-24">
      <motion.div
        className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-primary-100/40 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="text-gradient-blue">Answered</span>
            </>
          }
          subtitle="Everything you need to know about our products, services and doorstep support. Still have a question? We are one call away."
        />

        <div className="mt-12 flex flex-col gap-3">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.05}>
                <div
                  className={`overflow-hidden rounded-2xl bg-white shadow-premium ring-1 transition-all ${
                    isOpen ? 'ring-primary-300' : 'ring-primary-100/40'
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isOpen ? 'gradient-blue-green text-white' : 'bg-primary-50 text-primary-600'
                        }`}
                      >
                        <HelpCircle className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-semibold text-ink sm:text-base">{faq.q}</span>
                    </span>
                    <span
                      className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen ? 'bg-primary-600 text-white' : 'bg-primary-50 text-primary-600'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <p className="px-5 pb-5 pl-16 text-sm leading-relaxed text-slate2">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl gradient-mesh p-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-lg font-bold text-white">Still have a question?</p>
              <p className="text-sm text-white/70">Chat with us on WhatsApp — we reply fast.</p>
            </div>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-700 shadow-premium-lg transition-transform hover:scale-105"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
