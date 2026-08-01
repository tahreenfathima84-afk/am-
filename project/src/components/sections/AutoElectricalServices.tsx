import { motion } from 'framer-motion';
import {
  Cog,
  Wrench,
  RefreshCw,
  CircleDot,
  ScanLine,
  Cable,
  BatteryCharging,
  Zap,
  Lightbulb,
  Volume2,
  Search,
  Phone,
  MessageCircle,
  Calendar,
  type LucideIcon,
} from 'lucide-react';
import { AUTO_ELECTRICAL_SERVICES, COMPANY, WHATSAPP_LINK } from '@/data/content';
import { SectionHeading, staggerParent, staggerChild } from '../ui/Primitives';

const ICONS: Record<string, LucideIcon> = {
  Cog,
  Wrench,
  RefreshCw,
  CircleDot,
  ScanLine,
  Cable,
  BatteryCharging,
  Zap,
  Lightbulb,
  Volume2,
  Search,
};

export const AutoElectricalServices: React.FC = () => {
  const waLink = (name: string) =>
    `${WHATSAPP_LINK}&text=${encodeURIComponent(`I would like to book: ${name}`)}`;

  return (
    <section id="auto-electrical" className="relative overflow-hidden bg-white py-24">
      <motion.div
        className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-primary-100/40 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-secondary-100/40 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 14, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Auto Electrical"
          title={
            <>
              Auto Electrical <span className="text-gradient-blue">Services</span>
            </>
          }
          subtitle="From starter motors and alternators to full vehicle wiring and diagnostics — our auto electrical workshop handles every electrical fault your vehicle can throw at us."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {AUTO_ELECTRICAL_SERVICES.map((svc) => {
            const Icon = ICONS[svc.icon] ?? Wrench;
            return (
              <motion.div
                key={svc.name}
                variants={staggerChild}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group flex flex-col overflow-hidden rounded-3xl bg-cream shadow-premium ring-1 ring-primary-100/40 transition-shadow hover:shadow-premium-lg"
              >
                {/* image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 shadow-premium">
                    <Icon className="h-5 w-5 text-primary-600" />
                  </div>
                </div>
                {/* content */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-ink">{svc.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate2">{svc.desc}</p>
                  {/* action buttons */}
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-primary-100/50 pt-4">
                    <a
                      href={`tel:${COMPANY.phoneRaw}`}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary-50 px-3 py-2.5 text-xs font-semibold text-primary-600 transition-colors hover:bg-primary-100"
                    >
                      <Phone className="h-3.5 w-3.5" /> Call
                    </a>
                    <a
                      href={waLink(svc.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-secondary-50 px-3 py-2.5 text-xs font-semibold text-secondary-600 transition-colors hover:bg-secondary-100"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                    <a
                      href="#contact"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl gradient-blue-green px-3 py-2.5 text-xs font-semibold text-white shadow-premium"
                    >
                      <Calendar className="h-3.5 w-3.5" /> Book
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
