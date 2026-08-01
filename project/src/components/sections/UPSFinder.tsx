import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Building2,
  Store,
  Factory,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Phone,
  MessageCircle,
  Zap,
  Clock,
  Check,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { COMPANY, WHATSAPP_LINK } from '@/data/content';
import { SectionHeading, Reveal } from '../ui/Primitives';

type Step = 'usage' | 'load' | 'backup' | 'result';

const USAGE_TYPES = [
  { id: 'home', label: 'Home', desc: 'Apartment or independent house', icon: Home },
  { id: 'office', label: 'Office', desc: 'Computers, printers, networking', icon: Building2 },
  { id: 'commercial', label: 'Commercial', desc: 'Shop, clinic, restaurant', icon: Store },
  { id: 'industrial', label: 'Industrial', desc: 'Factory, warehouse, machinery', icon: Factory },
];

const LOADS: Record<string, { id: string; label: string; desc: string }[]> = {
  home: [
    { id: 'light', label: 'Light Load', desc: 'Lights, fans, TV — up to 300W' },
    { id: 'medium', label: 'Medium Load', desc: 'Lights, fans, TV, fridge — 300–600W' },
    { id: 'heavy', label: 'Heavy Load', desc: 'Lights, fans, TV, fridge, AC — 600–1500W' },
  ],
  office: [
    { id: 'small', label: 'Small Office', desc: '3–8 computers, networking — up to 500W' },
    { id: 'medium', label: 'Medium Office', desc: '8–20 computers, AC — 500–1500W' },
    { id: 'server', label: 'Server Room', desc: 'Servers, networking racks — 1500W+' },
  ],
  commercial: [
    { id: 'small', label: 'Small Shop', desc: 'Lights, billing, fridge — up to 400W' },
    { id: 'medium', label: 'Medium Shop', desc: 'Lights, AC, fridge, computers — 400–1200W' },
    { id: 'large', label: 'Large Establishment', desc: 'Multiple ACs, refrigeration — 1200W+' },
  ],
  industrial: [
    { id: 'light', label: 'Light Industrial', desc: 'Controls, sensors, lighting — up to 1kW' },
    { id: 'medium', label: 'Medium Industrial', desc: 'Machinery, motors — 1–10kW' },
    { id: 'heavy', label: 'Heavy Industrial', desc: 'Heavy machinery, production line — 10kW+' },
  ],
};

const BACKUP_TIMES = [
  { id: '30min', label: '30 minutes', desc: 'Quick save and safe shutdown' },
  { id: '1hr', label: '1 hour', desc: 'Short power cuts' },
  { id: '2hr', label: '2–3 hours', desc: 'Typical outage duration' },
  { id: '4hr', label: '4+ hours', desc: 'Long or frequent outages' },
];

type Rec = {
  title: string;
  capacity: string;
  products: string[];
  note: string;
};

function recommend(usage: string, load: string, backup: string): Rec {
  const backupMul = backup === '30min' ? 0.5 : backup === '1hr' ? 1 : backup === '2hr' ? 2.5 : 4;

  if (usage === 'home') {
    if (load === 'light') return {
      title: 'Home UPS — Light Load',
      capacity: '600VA – 900VA UPS + 100–120Ah battery',
      products: ['Luminous Zelio+ 1100', 'Microtek UPS SEBz 1000', 'Amaron 100Ah tubular battery'],
      note: `A 600–900VA UPS with a 100Ah battery gives you ${backup === '30min' ? '30+ minutes' : '2–4 hours'} of backup for lights, fans and TV.`,
    };
    if (load === 'medium') return {
      title: 'Home UPS — Medium Load',
      capacity: '900VA – 1500VA UPS + 150Ah battery',
      products: ['Luminous Zelio+ 1500', 'Microtek UPS SEBz 1500', 'Amaron 150Ah tubular battery'],
      note: 'A 900–1500VA inverter/UPS with a 150Ah tubular battery handles fridge, TV, fans and lights for hours.',
    };
    return {
      title: 'Home UPS — Heavy Load',
      capacity: '2kVA+ UPS + 2× 200Ah batteries',
      products: ['Luminous Pro 2kVA', 'Microtek 2kVA', 'Exide 200Ah tubular ×2'],
      note: 'Large homes with ACs need a 2kVA+ UPS and multiple high-capacity batteries for extended backup.',
    };
  }

  if (usage === 'office') {
    if (load === 'small') return {
      title: 'Office UPS — Small',
      capacity: '1–2 kVA online UPS',
      products: ['APC Smart-UPS 1kVA', 'Numeric 1kVA', 'Eaton 1kVA'],
      note: 'A 1–2 kVA online UPS protects 3–8 computers and networking from outages and voltage fluctuations.',
    };
    if (load === 'medium') return {
      title: 'Office UPS — Medium',
      capacity: '3–6 kVA online UPS',
      products: ['APC Smart-UPS 3kVA', 'Numeric 3kVA', 'Eaton 3kVA'],
      note: 'A 3–6 kVA online UPS with external batteries supports 8–20 computers plus AC and networking.',
    };
    return {
      title: 'Server Room UPS',
      capacity: '6–20 kVA double-conversion UPS',
      products: ['APC Symmetra 10kVA', 'Vertiv 10kVA', 'Schneider Galaxy 10kVA'],
      note: 'Server rooms need a 6–20 kVA double-conversion online UPS with extended runtime batteries.',
    };
  }

  if (usage === 'commercial') {
    if (load === 'small') return {
      title: 'Commercial UPS — Small Shop',
      capacity: '1–2 kVA UPS + 100Ah battery',
      products: ['Luminous Zelio+ 1100', 'Microtek UPS SEBz 1000', 'APC 1kVA'],
      note: 'A 1–2 kVA UPS keeps lights, billing systems and small fridges running through outages.',
    };
    if (load === 'medium') return {
      title: 'Commercial UPS — Medium Shop',
      capacity: '2–5 kVA online UPS + 150Ah battery',
      products: ['APC Smart-UPS 3kVA', 'Numeric 3kVA', 'Luminous 150Ah tubular'],
      note: 'A 2–5 kVA online UPS handles AC, refrigeration, computers and lighting for medium establishments.',
    };
    return {
      title: 'Commercial UPS — Large',
      capacity: '5–10 kVA online UPS + multiple batteries',
      products: ['APC Smart-UPS 5kVA', 'Vertiv 5kVA', 'Exide 150Ah ×4'],
      note: 'Large establishments with multiple ACs need a 5–10 kVA online UPS with extended battery bank.',
    };
  }

  // industrial
  if (load === 'light') return {
    title: 'Industrial UPS — Light',
    capacity: '3–10 kVA industrial UPS',
    products: ['Schneider Galaxy 3kVA', 'Eaton 5kVA', 'Vertiv 5kVA'],
    note: 'A 3–10 kVA industrial UPS provides clean power for control systems, sensors and lighting.',
  };
  if (load === 'medium') return {
    title: 'Industrial UPS — Medium',
    capacity: '10–50 kVA industrial UPS',
    products: ['Schneider Galaxy 20kVA', 'Eaton 20kVA', 'Vertiv 20kVA'],
    note: 'A 10–50 kVA UPS with isolation transformer supports machinery and motors during outages.',
  };
  return {
    title: 'Industrial UPS — Heavy',
    capacity: '50–200 kVA industrial UPS',
    products: ['Schneider Galaxy 100kVA', 'Eaton 100kVA', 'Vertiv 80kVA'],
    note: 'Heavy industrial loads need a 50–200 kVA UPS with custom battery sizing and AMC. Call for a site survey.',
  };
}

const STEPS: { key: Step; label: string }[] = [
  { key: 'usage', label: 'Usage' },
  { key: 'load', label: 'Load' },
  { key: 'backup', label: 'Backup' },
];

export const UPSFinder: React.FC = () => {
  const [step, setStep] = useState<Step>('usage');
  const [usage, setUsage] = useState('');
  const [load, setLoad] = useState('');
  const [backup, setBackup] = useState('');
  const [result, setResult] = useState<Rec | null>(null);

  const stepIndex = STEPS.findIndex((s) => s.key === step);

  const reset = () => {
    setStep('usage');
    setUsage('');
    setLoad('');
    setBackup('');
    setResult(null);
  };

  const finish = () => {
    const rec = recommend(usage, load, backup);
    setResult(rec);
    setStep('result');
    supabase.from('enquiries').insert({
      type: 'ups_finder',
      message: `UPS Finder: ${usage}/${load}/${backup} → ${rec.title} (${rec.capacity})`,
    });
  };

  return (
    <section id="ups-finder" className="relative overflow-hidden bg-white py-24">
      <motion.div
        className="absolute right-0 top-1/4 h-72 w-72 rounded-full bg-secondary-100/40 blur-3xl"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 11, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="UPS Sizing Tool"
          title={
            <>
              UPS Recommendation <span className="text-gradient-gold">Tool</span>
            </>
          }
          subtitle="Answer three quick questions about your usage, load and backup needs — get the right UPS capacity and product recommendations instantly."
        />

        <Reveal delay={0.15}>
          <div className="mt-12 overflow-hidden rounded-3xl bg-cream shadow-premium-lg ring-1 ring-primary-100/40">
            {/* progress */}
            <div className="flex items-center gap-1 bg-white px-6 py-4">
              {STEPS.map((s, i) => (
                <div
                  key={s.key}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    i <= stepIndex || step === 'result' ? 'gradient-blue-green' : 'bg-primary-100'
                  }`}
                />
              ))}
            </div>

            <div className="p-6 sm:p-10">
              <AnimatePresence mode="wait">
                {/* Step 1: usage type */}
                {step === 'usage' && (
                  <motion.div key="usage" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h3 className="text-xl font-bold text-ink">Where will the UPS be used?</h3>
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {USAGE_TYPES.map((u) => {
                        const Icon = u.icon;
                        return (
                          <button
                            key={u.id}
                            onClick={() => { setUsage(u.id); setStep('load'); }}
                            className="group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-premium ring-1 ring-primary-100/40 transition-all hover:-translate-y-1 hover:shadow-premium-lg hover:ring-primary-300"
                          >
                            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary-50 transition-colors group-hover:bg-primary-100">
                              <Icon className="h-6 w-6 text-primary-600" />
                            </span>
                            <div className="text-left">
                              <p className="text-sm font-bold text-ink">{u.label}</p>
                              <p className="text-xs text-slate2">{u.desc}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: load */}
                {step === 'load' && (
                  <motion.div key="load" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h3 className="text-xl font-bold text-ink">What is your approximate load?</h3>
                    <div className="mt-6 flex flex-col gap-3">
                      {LOADS[usage]?.map((l) => (
                        <button
                          key={l.id}
                          onClick={() => { setLoad(l.id); setStep('backup'); }}
                          className="group flex items-center justify-between rounded-2xl bg-white p-4 shadow-premium ring-1 ring-primary-100/40 transition-all hover:-translate-y-0.5 hover:shadow-premium-lg hover:ring-primary-300"
                        >
                          <span className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50">
                              <Zap className="h-5 w-5 text-primary-600" />
                            </span>
                            <span className="text-left">
                              <span className="block text-sm font-semibold text-ink">{l.label}</span>
                              <span className="block text-xs text-slate2">{l.desc}</span>
                            </span>
                          </span>
                          <ArrowRight className="h-4 w-4 text-slate2 transition-transform group-hover:translate-x-1 group-hover:text-primary-600" />
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep('usage')} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate2 transition-colors hover:text-primary-600">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  </motion.div>
                )}

                {/* Step 3: backup time */}
                {step === 'backup' && (
                  <motion.div key="backup" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h3 className="text-xl font-bold text-ink">How long do you need backup for?</h3>
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {BACKUP_TIMES.map((b) => (
                        <button
                          key={b.id}
                          onClick={() => { setBackup(b.id); finish(); }}
                          className="group flex flex-col gap-1 rounded-2xl bg-white p-4 shadow-premium ring-1 ring-primary-100/40 transition-all hover:-translate-y-0.5 hover:shadow-premium-lg hover:ring-primary-300"
                        >
                          <span className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-primary-600" />
                            <span className="text-sm font-bold text-ink">{b.label}</span>
                          </span>
                          <span className="text-xs text-slate2">{b.desc}</span>
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep('load')} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate2 transition-colors hover:text-primary-600">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  </motion.div>
                )}

                {/* Result */}
                {step === 'result' && result && (
                  <motion.div key="result" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg gradient-blue-green">
                        <Sparkles className="h-4 w-4 text-white" />
                      </span>
                      <span className="text-sm font-semibold uppercase tracking-wider text-primary-500">
                        Your UPS Recommendation
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold text-ink">{result.title}</h3>
                    <p className="mt-2 text-sm text-slate2">{result.note}</p>

                    <div className="mt-5 rounded-2xl bg-primary-50 p-4">
                      <p className="text-xs uppercase tracking-wider text-primary-500">Recommended Capacity</p>
                      <p className="mt-1 text-lg font-bold text-primary-700">{result.capacity}</p>
                    </div>

                    <p className="mt-5 text-sm font-semibold text-ink">Suggested products:</p>
                    <div className="mt-2 flex flex-col gap-2">
                      {result.products.map((p) => (
                        <div key={p} className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 shadow-premium ring-1 ring-primary-100/40">
                          <Check className="h-4 w-4 text-secondary-600" />
                          <span className="text-sm font-medium text-ink">{p}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={`${WHATSAPP_LINK}&text=${encodeURIComponent(`UPS Finder result: ${result.title}. Capacity: ${result.capacity}. Please share price and availability.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl gradient-blue-green px-5 py-3 text-sm font-semibold text-white shadow-premium transition-transform hover:scale-105"
                      >
                        <MessageCircle className="h-4 w-4" /> Get Quote on WhatsApp
                      </a>
                      <a
                        href={`tel:${COMPANY.phoneRaw}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-600 shadow-premium ring-1 ring-primary-100 transition-transform hover:scale-105"
                      >
                        <Phone className="h-4 w-4" /> Call for Price
                      </a>
                      <button onClick={reset} className="inline-flex items-center gap-2 rounded-xl bg-primary-50 px-5 py-3 text-sm font-semibold text-primary-600 transition-colors hover:bg-primary-100">
                        <RotateCcw className="h-4 w-4" /> Start Over
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
