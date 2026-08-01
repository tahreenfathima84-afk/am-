import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Heart,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { COMPANY, NAV_LINKS, WHATSAPP_LINK } from '@/data/content';
import { Reveal } from './ui/Primitives';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    await supabase.from('enquiries').insert({ type: 'newsletter', newsletter_email: email });
    setDone(true);
    setEmail('');
    setTimeout(() => setDone(false), 4000);
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      {/* top glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-400 to-transparent" />
      <motion.div
        className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-primary-500/15 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* newsletter */}
        <Reveal>
          <div className="-mt-16 mb-12 rounded-3xl gradient-mesh p-8 shadow-premium-lg ring-1 ring-white/10 lg:p-12">
            <div className="grid items-center gap-6 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  Get Power Tips & Offers
                </h3>
                <p className="mt-2 text-white/70">
                  Subscribe for battery care tips, seasonal offers and new product alerts. No spam, ever.
                </p>
              </div>
              <form onSubmit={subscribe} className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-white/40 focus:border-accent-400 focus:ring-2 focus:ring-accent-400/30"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary-700 transition-transform hover:scale-105"
                >
                  {done ? <CheckCircle2 className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                  {done ? 'Subscribed!' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>
        </Reveal>

        {/* main footer */}
        <div className="grid gap-10 pb-12 lg:grid-cols-4">
          {/* brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl gradient-blue-green">
                <Zap className="h-5 w-5 text-white" fill="white" />
              </span>
              <span className="text-lg font-bold">
                <span className="text-gradient-gold">AM</span> Enterprises
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {COMPANY.tagline}
            </p>
            <p className="mt-4 text-sm text-white/50">
              Complete Power Solutions — Batteries, UPS, Inverters, Solar & 24×7 Emergency Doorstep Service in Bengaluru.
            </p>
          </div>

          {/* quick links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-white"
                  >
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Our Services</h4>
            <ul className="mt-4 space-y-2.5">
              {[
                'Battery Sales & Exchange',
                'Emergency Doorstep Service',
                'UPS Installation & Repair',
                'Inverter Installation & Repair',
                'Solar Installation',
                'AMC Services',
              ].map((s) => (
                <li key={s}>
                  <a href="#contact" className="text-sm text-white/60 transition-colors hover:text-white">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h4>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-400" />
                <span className="text-sm text-white/60">
                  {COMPANY.address.line1}, {COMPANY.address.line3}, {COMPANY.address.line5}, {COMPANY.address.line6} – {COMPANY.address.line7}
                </span>
              </li>
              <li>
                <a href={`tel:${COMPANY.phoneRaw}`} className="flex items-center gap-2.5 text-sm text-white/60 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 flex-shrink-0 text-accent-400" /> {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2.5 break-all text-sm text-white/60 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 flex-shrink-0 text-accent-400" /> {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 flex-shrink-0 text-secondary-400" />
                <span className="text-sm text-white/60">{COMPANY.hours}</span>
              </li>
              <li>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} AM Enterprises. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-white/40">
            Powering India with <Heart className="h-3 w-3 text-accent-400" fill="currentColor" /> since 2000
          </p>
        </div>
      </div>
    </footer>
  );
};
