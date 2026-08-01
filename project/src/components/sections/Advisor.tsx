import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Car,
  Bike,
  Truck,
  Home,
  Server,
  Sun,
  Battery,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Check,
  Phone,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { COMPANY, WHATSAPP_LINK } from '@/data/content';
import { SectionHeading, Reveal } from '../ui/Primitives';

type Step = 'category' | 'detail' | 'result';

type Result = {
  title: string;
  capacity: string;
  products: string[];
  note: string;
  icon: string;
};

const CATEGORIES = [
  { id: 'car', label: 'Car', icon: Car },
  { id: 'bike', label: 'Bike / Scooter', icon: Bike },
  { id: 'truck', label: 'Truck / Bus', icon: Truck },
  { id: 'home-inverter', label: 'Home Inverter', icon: Home },
  { id: 'ups', label: 'UPS (Office / Industrial)', icon: Server },
  { id: 'solar', label: 'Solar System', icon: Sun },
];

const DETAILS: Record<string, { label: string; value: string; result: Result }[]> = {
  car: [
    {
      label: 'Hatchback / Sedan (Petrol)',
      value: 'hatchback',
      result: {
        title: 'Car Battery — Hatchback / Sedan',
        capacity: '35Ah – 45Ah',
        products: ['Exide Mileage 40Ah', 'Amaron Current 40Ah', 'SF Sonic 40Ah'],
        note: 'A 35–45Ah maintenance-free battery is ideal for most petrol hatchbacks and sedans.',
        icon: 'Car',
      },
    },
    {
      label: 'SUV / Diesel Sedan',
      value: 'suv',
      result: {
        title: 'Car Battery — SUV / Diesel',
        capacity: '60Ah – 80Ah',
        products: ['Exide Mileage 65Ah', 'Amaron Current 65Ah', 'Tata Green 65Ah'],
        note: 'Diesel engines and SUVs need higher cranking power — a 60–80Ah battery is recommended.',
        icon: 'Car',
      },
    },
    {
      label: 'Luxury / Premium Car',
      value: 'luxury',
      result: {
        title: 'Car Battery — Luxury / Premium',
        capacity: '80Ah – 100Ah',
        products: ['Exide Mileage 80Ah', 'Amaron Current 80Ah', 'Bosch S5 80Ah'],
        note: 'Premium cars with many electronics need a high-capacity, high-cranking battery.',
        icon: 'Car',
      },
    },
  ],
  bike: [
    {
      label: 'Standard Bike (100–150cc)',
      value: 'standard',
      result: {
        title: 'Bike Battery — Standard',
        capacity: '5Ah – 9Ah',
        products: ['Exide Xpress 9Ah', 'Amaron Pro Bike Rider 9Ah', 'SF Sonic 9Ah'],
        note: 'Most commuter bikes need a compact 5–9Ah maintenance-free battery.',
        icon: 'Bike',
      },
    },
    {
      label: 'Premium / Cruiser (200cc+)',
      value: 'premium',
      result: {
        title: 'Bike Battery — Premium / Cruiser',
        capacity: '9Ah – 14Ah',
        products: ['Amaron Pro Bike Rider 12Ah', 'Exide Xpress 12Ah', 'SF Sonic 12Ah'],
        note: 'Premium bikes with more electronics need a 9–14Ah battery.',
        icon: 'Bike',
      },
    },
    {
      label: 'Electric Scooter',
      value: 'ev',
      result: {
        title: 'EV Battery — Electric Scooter',
        capacity: 'Custom Li-ion pack',
        products: ['Custom Li-ion Battery Pack', 'EV Battery Replacement'],
        note: 'EV scooters use custom lithium-ion packs. Call us with your scooter model for a quote.',
        icon: 'BatteryCharging',
      },
    },
  ],
  truck: [
    {
      label: 'Light Commercial Vehicle',
      value: 'lcv',
      result: {
        title: 'Truck Battery — Light Commercial',
        capacity: '100Ah – 135Ah',
        products: ['Exide FMT0-100Ah', 'Amaron Heavy 100Ah', 'SF Sonic 100Ah'],
        note: 'Light trucks and tempos need a 100–135Ah heavy-duty battery.',
        icon: 'Truck',
      },
    },
    {
      label: 'Heavy Truck / Bus / Tractor',
      value: 'heavy',
      result: {
        title: 'Battery — Heavy Truck / Bus / Tractor',
        capacity: '150Ah – 200Ah',
        products: ['Exide FMT0-150Ah', 'Amaron Heavy 150Ah', 'Tata Green 150Ah'],
        note: 'Heavy vehicles need 150–200Ah batteries with high cranking power.',
        icon: 'Truck',
      },
    },
  ],
  'home-inverter': [
    {
      label: 'Small Home (2 BHK, basic load)',
      value: 'small',
      result: {
        title: 'Inverter + Battery — Small Home',
        capacity: '600VA inverter + 100–120Ah battery',
        products: ['Luminous Zelio+ 1100', 'Microtek UPS SEBz 1000', 'Amaron 100Ah tubular'],
        note: 'A 600–900VA inverter with a 100–120Ah tubular battery powers lights, fans and TV for 4–6 hours.',
        icon: 'Home',
      },
    },
    {
      label: 'Medium Home (3 BHK, fridge + TV)',
      value: 'medium',
      result: {
        title: 'Inverter + Battery — Medium Home',
        capacity: '900VA–1500VA inverter + 150Ah battery',
        products: ['Luminous Zelio+ 1500', 'Microtek UPS SEBz 1500', 'Amaron 150Ah tubular'],
        note: 'A 900–1500VA inverter with a 150Ah battery handles fridge, TV, fans and lights.',
        icon: 'Home',
      },
    },
    {
      label: 'Large Home / Multiple ACs',
      value: 'large',
      result: {
        title: 'Inverter + Battery — Large Home',
        capacity: '2kVA+ inverter + 2× 200Ah batteries',
        products: ['Luminous Pro 2kVA', 'Microtek 2kVA', 'Exide 200Ah tubular ×2'],
        note: 'Large homes with ACs need a 2kVA+ inverter and multiple high-capacity batteries.',
        icon: 'Home',
      },
    },
  ],
  ups: [
    {
      label: 'Office (3–10 computers)',
      value: 'office',
      result: {
        title: 'UPS — Office',
        capacity: '1–3 kVA online UPS',
        products: ['APC Smart-UPS 1kVA', 'Numeric 1kVA', 'Eaton 1kVA'],
        note: 'An online 1–3 kVA UPS protects computers and networking from outages and surges.',
        icon: 'Server',
      },
    },
    {
      label: 'Server Room / Data Centre',
      value: 'server',
      result: {
        title: 'UPS — Server Room',
        capacity: '6–20 kVA online UPS',
        products: ['APC Symmetra 10kVA', 'Vertiv 10kVA', 'Schneider Galaxy 10kVA'],
        note: 'Server rooms need a 6–20 kVA double-conversion online UPS with extended runtime.',
        icon: 'Server',
      },
    },
    {
      label: 'Industrial / Factory',
      value: 'industrial',
      result: {
        title: 'UPS — Industrial',
        capacity: '20–200 kVA industrial UPS',
        products: ['Schneider Galaxy 20kVA+', 'Eaton 20kVA+', 'Vertiv 20kVA+'],
        note: 'Industrial loads need a 20–200 kVA UPS with isolation transformer and AMC.',
        icon: 'Server',
      },
    },
  ],
  solar: [
    {
      label: 'Home Rooftop (1–3 kW)',
      value: 'home',
      result: {
        title: 'Solar — Home Rooftop',
        capacity: '1–3 kW system',
        products: ['Luminous 1kW solar', 'Microtek 1kW solar', '250W × 4–12 panels'],
        note: 'A 1–3 kW rooftop system can cut your electricity bill by 50–80%. We handle net-metering.',
        icon: 'Sun',
      },
    },
    {
      label: 'Commercial / Shop (5–10 kW)',
      value: 'commercial',
      result: {
        title: 'Solar — Commercial',
        capacity: '5–10 kW system',
        products: ['Luminous 5kW solar', 'Microtek 5kW', '550W × 9–18 panels'],
        note: 'A 5–10 kW system is ideal for shops, clinics and small offices with day-time usage.',
        icon: 'Sun',
      },
    },
    {
      label: 'Industrial / Large Setup (10kW+)',
      value: 'industrial-solar',
      result: {
        title: 'Solar — Industrial',
        capacity: '10–50 kW system',
        products: ['Custom 10kW+ design', 'Luminous / Schneider inverters', '550W panels'],
        note: 'Industrial solar needs a custom design with load analysis and grid-tie inverters. Call us for a site survey.',
        icon: 'Sun',
      },
    },
  ],
};

const RESULT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Car,
  Bike,
  Truck,
  Home,
  Server,
  Sun,
  BatteryCharging: Battery,
};

export const Advisor: React.FC = () => {
  const [step, setStep] = useState<Step>('category');
  const [category, setCategory] = useState<string>('');
  const [detail, setDetail] = useState<string>('');
  const [result, setResult] = useState<Result | null>(null);
  const [saving, setSaving] = useState(false);

  const pickCategory = (id: string) => {
    setCategory(id);
    setStep('detail');
  };

  const pickDetail = (value: string) => {
    const r = DETAILS[category]?.find((d) => d.value === value)?.result;
    if (r) {
      setResult(r);
      setStep('result');
      setSaving(true);
      supabase
        .from('enquiries')
        .insert({ type: 'advisor', vehicle_type: category, advisor_answer: r.title })
        .then(() => setSaving(false));
    }
  };

  const reset = () => {
    setStep('category');
    setCategory('');
    setDetail('');
    setResult(null);
  };

  return (
    <section id="advisor" className="relative overflow-hidden bg-white py-24">
      <motion.div
        className="absolute left-1/2 top-0 h-64 w-[500px] -translate-x-1/2 rounded-full bg-primary-100/40 blur-3xl"
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Smart Tool"
          title={
            <>
              AI Battery & UPS <span className="text-gradient-blue">Advisor</span>
            </>
          }
          subtitle="Not sure what capacity you need? Answer two quick questions and our advisor recommends the right battery, UPS or solar setup — instantly."
        />

        <Reveal delay={0.15}>
          <div className="mt-12 overflow-hidden rounded-3xl bg-cream shadow-premium-lg ring-1 ring-primary-100/40">
            {/* progress bar */}
            <div className="flex items-center gap-1 bg-white px-6 py-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    (step === 'category' && i === 0) ||
                    (step === 'detail' && i <= 1) ||
                    (step === 'result' && i <= 2)
                      ? 'gradient-blue-green'
                      : 'bg-primary-100'
                  }`}
                />
              ))}
            </div>

            <div className="p-6 sm:p-10">
              <AnimatePresence mode="wait">
                {/* Step 1: category */}
                {step === 'category' && (
                  <motion.div
                    key="category"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-bold text-ink">
                      What do you need power for?
                    </h3>
                    <p className="mt-1 text-sm text-slate2">Select a category to begin.</p>
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {CATEGORIES.map((c) => {
                        const Icon = c.icon;
                        return (
                          <button
                            key={c.id}
                            onClick={() => pickCategory(c.id)}
                            className="group flex flex-col items-center gap-3 rounded-2xl bg-white p-5 shadow-premium ring-1 ring-primary-100/40 transition-all hover:-translate-y-1 hover:shadow-premium-lg hover:ring-primary-300"
                          >
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 transition-colors group-hover:bg-primary-100">
                              <Icon className="h-7 w-7 text-primary-600" />
                            </span>
                            <span className="text-sm font-semibold text-ink">{c.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: detail */}
                {step === 'detail' && (
                  <motion.div
                    key="detail"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-xl font-bold text-ink">
                      Tell us a bit more
                    </h3>
                    <p className="mt-1 text-sm text-slate2">
                      Pick the option that best matches your need.
                    </p>
                    <div className="mt-6 flex flex-col gap-3">
                      {DETAILS[category]?.map((d) => (
                        <button
                          key={d.value}
                          onClick={() => pickDetail(d.value)}
                          className="group flex items-center justify-between rounded-2xl bg-white p-4 shadow-premium ring-1 ring-primary-100/40 transition-all hover:-translate-y-0.5 hover:shadow-premium-lg hover:ring-primary-300"
                        >
                          <span className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50">
                              <Check className="h-5 w-5 text-primary-600" />
                            </span>
                            <span className="text-sm font-semibold text-ink">{d.label}</span>
                          </span>
                          <ArrowRight className="h-4 w-4 text-slate2 transition-transform group-hover:translate-x-1 group-hover:text-primary-600" />
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={reset}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate2 transition-colors hover:text-primary-600"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  </motion.div>
                )}

                {/* Step 3: result */}
                {step === 'result' && result && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg gradient-blue-green">
                        <Sparkles className="h-4 w-4 text-white" />
                      </span>
                      <span className="text-sm font-semibold uppercase tracking-wider text-primary-500">
                        Your Recommendation
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold text-ink">{result.title}</h3>
                    <p className="mt-2 text-sm text-slate2">{result.note}</p>

                    <div className="mt-5 rounded-2xl bg-primary-50 p-4">
                      <p className="text-xs uppercase tracking-wider text-primary-500">
                        Recommended Capacity
                      </p>
                      <p className="mt-1 text-lg font-bold text-primary-700">{result.capacity}</p>
                    </div>

                    <p className="mt-5 text-sm font-semibold text-ink">Suggested products:</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {result.products.map((p) => (
                        <span
                          key={p}
                          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-premium ring-1 ring-primary-100/40"
                        >
                          {p}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl gradient-blue-green px-5 py-3 text-sm font-semibold text-white shadow-premium transition-transform hover:scale-105"
                      >
                        Get This on WhatsApp <ArrowRight className="h-4 w-4" />
                      </a>
                      <a
                        href={`tel:${COMPANY.phoneRaw}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-600 shadow-premium ring-1 ring-primary-100 transition-transform hover:scale-105"
                      >
                        <Phone className="h-4 w-4" /> Call for Price
                      </a>
                      <button
                        onClick={reset}
                        className="inline-flex items-center gap-2 rounded-xl bg-primary-50 px-5 py-3 text-sm font-semibold text-primary-600 transition-colors hover:bg-primary-100"
                      >
                        <RotateCcw className="h-4 w-4" /> Start Over
                      </button>
                    </div>
                    {saving && (
                      <p className="mt-3 text-xs text-slate2">Saving your recommendation…</p>
                    )}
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
