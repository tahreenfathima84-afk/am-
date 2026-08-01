import { useEffect, useRef, useState } from 'react';
import {
  useInView,
  useMotionValue,
  useSpring,
  motion,
  type Variants,
} from 'framer-motion';
import { Zap } from 'lucide-react';

/* ---------- Reveal on scroll ---------- */
export const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}> = ({ children, className, delay = 0, y = 28, once = true }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

/* ---------- Stagger container ---------- */
export const staggerParent: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const StaggerGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <motion.div
    className={className}
    variants={staggerParent}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '-60px' }}
  >
    {children}
  </motion.div>
);

/* ---------- Section heading ---------- */
export const SectionHeading: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}> = ({ eyebrow, title, subtitle, center = true, light = false }) => (
  <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
    {eyebrow && (
      <Reveal>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
            light
              ? 'bg-white/10 text-accent-300 ring-1 ring-white/20'
              : 'bg-primary-50 text-primary-600 ring-1 ring-primary-100'
          }`}
        >
          <Zap className="h-3.5 w-3.5" />
          {eyebrow}
        </span>
      </Reveal>
    )}
    <Reveal delay={0.08}>
      <h2
        className={`mt-5 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
    </Reveal>
    {subtitle && (
      <Reveal delay={0.16}>
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-white/70' : 'text-slate2'}`}>
          {subtitle}
        </p>
      </Reveal>
    )}
  </div>
);

/* ---------- Animated counter ---------- */
export const AnimatedCounter: React.FC<{
  value: string;
  suffix?: string;
  duration?: number;
  className?: string;
}> = ({ value, suffix = '', duration = 2, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const target = parseInt(value, 10);
    if (isNaN(target)) {
      setDisplay(value + suffix);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.floor(eased * target);
      setDisplay(current.toLocaleString('en-IN') + (p === 1 ? suffix : ''));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};

/* ---------- Magnetic button ---------- */
export const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  strength?: number;
}> = ({ children, className = '', href, onClick, strength = 0.35 }) => {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const content = (
    <motion.span
      style={{ x: sx, y: sy }}
      className={`inline-flex items-center justify-center gap-2 ${className}`}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        onClick={onClick}
        className="inline-block"
      >
        {content}
      </a>
    );
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={onClick}
      className="inline-block"
    >
      {content}
    </button>
  );
};

/* ---------- Ripple button ---------- */
export const RippleButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
}> = ({ children, className = '', href, onClick }) => {
  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const circle = document.createElement('span');
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    circle.className = 'ripple-circle';
    circle.style.width = circle.style.height = `${size}px`;
    circle.style.left = `${e.clientX - rect.left - size / 2}px`;
    circle.style.top = `${e.clientY - rect.top - size / 2}px`;
    el.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
    onClick?.();
  };

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        className={`ripple-btn ${className}`}
      >
        {children}
      </a>
    );
  }
  return (
    <button onClick={handleClick} className={`ripple-btn ${className}`}>
      {children}
    </button>
  );
};

/* ---------- Accent helpers ---------- */
export const accentText = (accent: 'primary' | 'secondary' | 'accent') =>
  accent === 'primary' ? 'text-primary-600' : accent === 'secondary' ? 'text-secondary-600' : 'text-accent-600';

export const accentBg = (accent: 'primary' | 'secondary' | 'accent') =>
  accent === 'primary' ? 'bg-primary-600' : accent === 'secondary' ? 'bg-secondary-600' : 'bg-accent-500';

export const accentRing = (accent: 'primary' | 'secondary' | 'accent') =>
  accent === 'primary' ? 'ring-primary-100' : accent === 'secondary' ? 'ring-secondary-100' : 'ring-accent-100';

export const accentSoftBg = (accent: 'primary' | 'secondary' | 'accent') =>
  accent === 'primary' ? 'bg-primary-50' : accent === 'secondary' ? 'bg-secondary-50' : 'bg-accent-50';

export const accentGradient = (accent: 'primary' | 'secondary' | 'accent') =>
  accent === 'primary'
    ? 'from-primary-500 to-primary-700'
    : accent === 'secondary'
    ? 'from-secondary-500 to-secondary-700'
    : 'from-accent-400 to-accent-600';
