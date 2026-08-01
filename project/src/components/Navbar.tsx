import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Phone, Zap, ShoppingCart } from 'lucide-react';
import { COMPANY, NAV_LINKS, WHATSAPP_LINK } from '@/data/content';
import { RippleButton } from './ui/Primitives';
import { useCart } from '@/lib/cart';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const { count, open: openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      {/* scroll progress */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-[60] h-0.5 origin-left gradient-blue-green"
        style={{ scaleX: progress }}
      />

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass shadow-premium py-2' : 'bg-transparent py-4'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* logo */}
          <a href="#home" className="group flex items-center gap-2.5" onClick={close}>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl gradient-blue-green shadow-glow-blue transition-transform group-hover:scale-110">
              <Zap className="h-5 w-5 text-white" fill="white" />
            </span>
            <span className={`text-lg font-bold tracking-tight ${scrolled ? 'text-ink' : 'text-ink'}`}>
              <span className="text-gradient-blue">AM</span> Enterprises
            </span>
          </a>

          {/* desktop nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href + link.label} className="group relative">
                <a
                  href={link.href}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    scrolled ? 'text-ink/80 hover:text-primary-600' : 'text-ink/80 hover:text-primary-600'
                  }`}
                >
                  {link.label}
                  <span className="absolute bottom-1 left-3 right-3 h-0.5 origin-left scale-x-0 rounded-full gradient-blue-green transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          {/* desktop CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
            >
              <Phone className="h-4 w-4" />
              {COMPANY.phone}
            </a>
            <button
              onClick={openCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors hover:bg-primary-100"
              aria-label="Open cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
            <RippleButton
              href={WHATSAPP_LINK}
              className="rounded-xl gradient-blue-green px-5 py-2.5 text-sm font-semibold text-white shadow-premium transition-shadow hover:shadow-premium-lg"
            >
              Book a Service
            </RippleButton>
          </div>

          {/* mobile cart + toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={openCart}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl ${
                scrolled ? 'bg-primary-50 text-primary-600' : 'bg-white/70 text-primary-600 backdrop-blur'
              }`}
              aria-label="Open cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                scrolled ? 'bg-primary-50 text-primary-600' : 'bg-white/70 text-primary-600 backdrop-blur'
              }`}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="mx-4 mt-3 rounded-2xl glass p-4 shadow-premium-lg">
                <ul className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href + link.label}>
                      <a
                        href={link.href}
                        onClick={close}
                        className="block rounded-lg px-4 py-3 text-sm font-medium text-ink/80 transition-colors hover:bg-primary-50 hover:text-primary-600"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-col gap-2 border-t border-primary-100/50 pt-3">
                  <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="flex items-center justify-center gap-2 rounded-xl bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-600"
                  >
                    <Phone className="h-4 w-4" /> Call {COMPANY.phone}
                  </a>
                  <RippleButton
                    href={WHATSAPP_LINK}
                    className="rounded-xl gradient-blue-green px-4 py-3 text-center text-sm font-semibold text-white shadow-premium"
                  >
                    Book a Service on WhatsApp
                  </RippleButton>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};
