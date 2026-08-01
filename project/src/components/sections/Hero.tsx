import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Zap,
  Phone,
  MessageCircle,
  ArrowRight,
  Star,
  ShieldCheck,
  Clock,
  Truck,
} from 'lucide-react';
import { COMPANY, IMAGES, WHATSAPP_LINK } from '@/data/content';
import { RippleButton, MagneticButton } from '../ui/Primitives';

export const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const spotX = useTransform(sx, (v) => `${v}%`);
  const spotY = useTransform(sy, (v) => `${v}%`);

  const pX = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const pY = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
    pX.set((e.clientX - rect.left - rect.width / 2) / 30);
    pY.set((e.clientY - rect.top - rect.height / 2) / 30);
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={handleMouse}
      className="relative min-h-screen overflow-hidden gradient-mesh pt-24 pb-16"
    >
      {/* mouse spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: useTransform(
            [spotX, spotY],
            ([x, y]) =>
              `radial-gradient(600px circle at ${x} ${y}, rgba(212,175,55,0.18), transparent 70%)`
          ),
        }}
      />

      {/* animated background shapes */}
      <motion.div
        className="absolute -left-20 top-40 h-72 w-72 rounded-full bg-secondary-500/20 blur-3xl"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-10 top-60 h-80 w-80 rounded-full bg-accent-400/15 blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-primary-400/20 blur-3xl"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* left copy */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent-300 ring-1 ring-white/20 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary-400" />
            </span>
            Complete Power Solutions · Bengaluru
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
          >
            Complete Power Solutions{' '}
            <span className="text-gradient-gold">Under One Roof</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0"
          >
            Batteries · UPS · Inverters · Solar Solutions · Installation · Repairs · AMC ·{' '}
            <span className="font-semibold text-accent-300">Emergency Doorstep Service</span>
          </motion.p>

          {/* buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <RippleButton
              href="#products"
              className="group rounded-xl gradient-blue-gold px-6 py-3.5 text-sm font-semibold text-white shadow-glow-gold"
            >
              Explore Products
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </RippleButton>
            <RippleButton
              href="#contact"
              className="rounded-xl bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition-colors hover:bg-white/20"
            >
              Book a Service
            </RippleButton>
            <MagneticButton
              href={`tel:${COMPANY.phoneRaw}`}
              className="rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-primary-700 shadow-premium-lg"
            >
              <Phone className="h-4 w-4" /> Call Now
            </MagneticButton>
            <MagneticButton
              href={WHATSAPP_LINK}
              className="rounded-xl bg-secondary-600 px-6 py-3.5 text-sm font-semibold text-white shadow-premium"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </MagneticButton>
          </motion.div>

          {/* trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/70 lg:justify-start"
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-secondary-400" /> 100% Genuine Products
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-accent-300" /> 24×7 Service
            </span>
            <span className="flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-primary-300" /> Doorstep Delivery
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="h-4 w-4 text-accent-300" fill="currentColor" /> 4.9 Rating
            </span>
          </motion.div>
        </div>

        {/* right visual */}
        <div className="relative hidden lg:block">
          <motion.div
            style={{ x: pX, y: pY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative"
          >
            {/* main image */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="overflow-hidden rounded-3xl shadow-premium-lg ring-1 ring-white/20"
            >
              <img
                src={IMAGES.heroBattery}
                alt="Premium automotive battery"
                className="h-[460px] w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />
            </motion.div>

            {/* floating card 1 — rating */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -left-8 top-12 rounded-2xl glass p-4 shadow-premium-lg"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-50">
                  <Star className="h-5 w-5 text-secondary-600" fill="currentColor" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-ink">4.9</p>
                  <p className="text-xs text-slate2">50,000+ Reviews</p>
                </div>
              </div>
            </motion.div>

            {/* floating card 2 — 24/7 */}
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -right-6 bottom-20 rounded-2xl glass p-4 shadow-premium-lg"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50">
                  <Zap className="h-5 w-5 text-primary-600" fill="currentColor" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">24×7 Emergency</p>
                  <p className="text-xs text-slate2">Doorstep Battery Service</p>
                </div>
              </div>
            </motion.div>

            {/* floating card 3 — brands */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="absolute -right-4 top-4 rounded-2xl glass px-4 py-2 shadow-premium-lg"
            >
              <p className="text-xs font-semibold text-ink">18+ Premium Brands</p>
              <p className="text-[10px] text-slate2">Exide · Amaron · Luminous</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream to-transparent" />
    </section>
  );
};
