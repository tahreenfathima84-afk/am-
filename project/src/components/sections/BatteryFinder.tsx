import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Car,
  Bike,
  Truck,
  Bus,
  Tractor,
  BatteryCharging,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Check,
  Phone,
  MessageCircle,
  Search,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { COMPANY, WHATSAPP_LINK, formatINR, SHOP_BATTERIES } from '@/data/content';
import { SectionHeading, Reveal } from '../ui/Primitives';

type Step = 'vehicle' | 'brand' | 'model' | 'year' | 'fuel' | 'result';

const VEHICLE_TYPES = [
  { id: 'car', label: 'Car', icon: Car },
  { id: 'bike', label: 'Bike / Scooter', icon: Bike },
  { id: 'truck', label: 'Truck', icon: Truck },
  { id: 'bus', label: 'Bus', icon: Bus },
  { id: 'tractor', label: 'Tractor', icon: Tractor },
  { id: 'ev', label: 'EV', icon: BatteryCharging },
];

const BRANDS: Record<string, string[]> = {
  car: ['Maruti Suzuki', 'Hyundai', 'Tata', 'Mahindra', 'Honda', 'Toyota', 'Kia', 'Volkswagen', 'Renault', 'Nissan', 'Ford', 'Skoda'],
  bike: ['Hero', 'Honda', 'Bajaj', 'TVS', 'Royal Enfield', 'Yamaha', 'Suzuki', 'KTM', 'Jawa', 'OLA', 'Ather', 'Revolt'],
  truck: ['Tata', 'Ashok Leyland', 'Eicher', 'BharatBenz', 'Mahindra', 'Force', 'Swaraj Mazda', 'Isuzu'],
  bus: ['Tata', 'Ashok Leyland', 'Eicher', 'BharatBenz', 'Force', 'Swaraj Mazda'],
  tractor: ['Mahindra', 'Swaraj', 'John Deere', 'TAFE', 'Massey Ferguson', 'New Holland', 'Sonalika', 'VST'],
  ev: ['Tata', 'MG', 'BYD', 'Hyundai', 'Kia', 'Ather', 'OLA', 'Revolt', 'BMW', 'Mercedes'],
};

const MODELS: Record<string, string[]> = {
  car: ['Hatchback', 'Sedan', 'SUV / MUV', 'Luxury / Premium'],
  bike: ['Commuter (100-150cc)', 'Premium (150-250cc)', 'Cruiser (250cc+)', 'Scooter'],
  truck: ['Light Commercial', 'Medium Duty', 'Heavy Duty'],
  bus: ['Mini Bus', 'Standard Bus', 'Luxury Coach'],
  tractor: ['Small (Below 30 HP)', 'Medium (30-50 HP)', 'Large (50+ HP)'],
  ev: ['Electric Scooter', 'Electric Car', 'Electric SUV'],
};

const FUELS: Record<string, string[]> = {
  car: ['Petrol', 'Diesel', 'CNG', 'Electric'],
  bike: ['Petrol', 'Electric'],
  truck: ['Diesel', 'CNG'],
  bus: ['Diesel', 'CNG'],
  tractor: ['Diesel'],
  ev: ['Electric'],
};

const YEARS = ['2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014 or older'];

type Rec = {
  title: string;
  capacity: string;
  note: string;
  batteryIds: string[];
};

function recommend(vehicle: string, model: string, fuel: string, year: string): Rec {
  const isOld = year.includes('older') || Number(year) <= 2016;

  if (vehicle === 'car') {
    if (model === 'Hatchback') return {
      title: 'Car Battery — Hatchback',
      capacity: '35Ah – 45Ah',
      note: `${fuel} hatchbacks need a compact 35–45Ah maintenance-free battery${isOld ? '. Older vehicles may benefit from a higher-CRM variant.' : '.'}`,
      batteryIds: ['sb3', 'sb1', 'sb2'],
    };
    if (model === 'Sedan') return {
      title: 'Car Battery — Sedan',
      capacity: '45Ah – 65Ah',
      note: `${fuel} sedans need a 45–65Ah battery for reliable daily starts.`,
      batteryIds: ['sb1', 'sb2', 'sb21'],
    };
    if (model === 'SUV / MUV') return {
      title: 'Car Battery — SUV / MUV',
      capacity: '65Ah – 80Ah',
      note: `SUVs${fuel === 'Diesel' ? ' with diesel engines' : ''} need 65–80Ah for higher cranking power.`,
      batteryIds: ['sb6', 'sb21', 'sb2'],
    };
    return {
      title: 'Car Battery — Luxury / Premium',
      capacity: '80Ah – 100Ah',
      note: 'Premium cars with many electronics need a high-capacity, high-cranking battery.',
      batteryIds: ['sb6', 'sb21'],
    };
  }

  if (vehicle === 'bike') {
    if (model === 'Commuter (100-150cc)') return {
      title: 'Bike Battery — Commuter',
      capacity: '5Ah – 9Ah',
      note: 'Most commuter bikes need a compact 5–9Ah maintenance-free battery.',
      batteryIds: ['sb4', 'sb5', 'sb20'],
    };
    if (model === 'Premium (150-250cc)') return {
      title: 'Bike Battery — Premium',
      capacity: '9Ah – 12Ah',
      note: 'Premium bikes with more electronics need a 9–12Ah battery.',
      batteryIds: ['sb4', 'sb5'],
    };
    if (model === 'Cruiser (250cc+)') return {
      title: 'Bike Battery — Cruiser',
      capacity: '12Ah – 14Ah',
      note: 'Cruiser motorcycles need a 12–14Ah battery for high-compression starts.',
      batteryIds: ['sb4'],
    };
    return {
      title: 'Scooter Battery',
      capacity: '5Ah – 9Ah',
      note: 'Scooters need a compact 5–9Ah battery for self-start and electronics.',
      batteryIds: ['sb5', 'sb20'],
    };
  }

  if (vehicle === 'truck') {
    if (model === 'Light Commercial') return {
      title: 'Truck Battery — Light Commercial',
      capacity: '100Ah – 135Ah',
      note: 'Light trucks and tempos need a 100–135Ah heavy-duty battery.',
      batteryIds: ['sb7', 'sb11'],
    };
    return {
      title: 'Truck Battery — Heavy Duty',
      capacity: '150Ah – 200Ah',
      note: 'Heavy trucks need 150–200Ah batteries with high cranking power.',
      batteryIds: ['sb8'],
    };
  }

  if (vehicle === 'bus') return {
    title: 'Bus Battery',
    capacity: '150Ah – 200Ah',
    note: 'Buses need 150–200Ah heavy-duty batteries for reliable starts and electrical load.',
    batteryIds: ['sb9', 'sb8'],
  };

  if (vehicle === 'tractor') return {
    title: 'Tractor Battery',
    capacity: '80Ah – 100Ah',
    note: 'Tractors need 80–100Ah batteries with high cranking power for diesel engines.',
    batteryIds: ['sb10', 'sb11'],
  };

  return {
    title: 'EV Battery',
    capacity: 'Custom Li-ion pack',
    note: 'EVs use custom lithium-ion packs. Call us with your vehicle model for a tailored quote.',
    batteryIds: [],
  };
}

const STEPS: { key: Step; label: string }[] = [
  { key: 'vehicle', label: 'Vehicle' },
  { key: 'brand', label: 'Brand' },
  { key: 'model', label: 'Model' },
  { key: 'year', label: 'Year' },
  { key: 'fuel', label: 'Fuel' },
];

export const BatteryFinder: React.FC = () => {
  const [step, setStep] = useState<Step>('vehicle');
  const [vehicle, setVehicle] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [fuel, setFuel] = useState('');
  const [result, setResult] = useState<Rec | null>(null);

  const stepIndex = STEPS.findIndex((s) => s.key === step);

  const pick = (value: string, setter: (v: string) => void, nextStep: Step) => {
    setter(value);
    if (nextStep === 'result') {
      const rec = recommend(
        vehicle,
        vehicle === 'car' ? model : vehicle === 'bike' ? model : model,
        fuel || '',
        year
      );
      setResult(rec);
      setStep('result');
      supabase.from('enquiries').insert({
        type: 'battery_finder',
        message: `Battery Finder: ${vehicle}/${brand}/${model}/${year}/${fuel} → ${rec.title} (${rec.capacity})`,
      });
    } else {
      setStep(nextStep);
    }
  };

  const reset = () => {
    setStep('vehicle');
    setVehicle('');
    setBrand('');
    setModel('');
    setYear('');
    setFuel('');
    setResult(null);
  };

  const recommendedBatteries = result
    ? result.batteryIds.map((id) => SHOP_BATTERIES.find((b) => b.id === id)).filter(Boolean)
    : [];

  return (
    <section id="battery-finder" className="relative overflow-hidden bg-cream py-24">
      <motion.div
        className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-primary-100/50 blur-3xl"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-secondary-100/40 blur-3xl"
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Find Your Battery"
          title={
            <>
              Vehicle Battery <span className="text-gradient-blue">Finder</span>
            </>
          }
          subtitle="Tell us your vehicle details step by step and we will recommend the exact battery that fits — with capacity, warranty and price."
        />

        <Reveal delay={0.15}>
          <div className="mt-12 overflow-hidden rounded-3xl bg-white shadow-premium-lg ring-1 ring-primary-100/40">
            {/* progress */}
            <div className="flex items-center gap-1 bg-cream px-6 py-4">
              {STEPS.map((s, i) => (
                <div
                  key={s.key}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    i <= stepIndex ? 'gradient-blue-green' : 'bg-primary-100'
                  }`}
                />
              ))}
            </div>

            <div className="p-6 sm:p-10">
              <AnimatePresence mode="wait">
                {/* Step 1: vehicle type */}
                {step === 'vehicle' && (
                  <motion.div key="vehicle" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h3 className="text-xl font-bold text-ink">Select your vehicle type</h3>
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {VEHICLE_TYPES.map((v) => {
                        const Icon = v.icon;
                        return (
                          <button
                            key={v.id}
                            onClick={() => pick(v.id, setVehicle, 'brand')}
                            className="group flex flex-col items-center gap-3 rounded-2xl bg-cream p-5 shadow-premium ring-1 ring-primary-100/40 transition-all hover:-translate-y-1 hover:shadow-premium-lg hover:ring-primary-300"
                          >
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 transition-colors group-hover:bg-primary-100">
                              <Icon className="h-7 w-7 text-primary-600" />
                            </span>
                            <span className="text-sm font-semibold text-ink">{v.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: brand */}
                {step === 'brand' && (
                  <motion.div key="brand" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h3 className="text-xl font-bold text-ink">Select your vehicle brand</h3>
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                      {BRANDS[vehicle]?.map((b) => (
                        <button
                          key={b}
                          onClick={() => pick(b, setBrand, 'model')}
                          className="rounded-xl bg-cream px-4 py-3 text-sm font-semibold text-ink shadow-premium ring-1 ring-primary-100/40 transition-all hover:-translate-y-0.5 hover:shadow-premium-lg hover:ring-primary-300"
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep('vehicle')} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate2 transition-colors hover:text-primary-600">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  </motion.div>
                )}

                {/* Step 3: model */}
                {step === 'model' && (
                  <motion.div key="model" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h3 className="text-xl font-bold text-ink">Select your vehicle model type</h3>
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {MODELS[vehicle]?.map((m) => (
                        <button
                          key={m}
                          onClick={() => pick(m, setModel, 'year')}
                          className="rounded-xl bg-cream px-4 py-3 text-sm font-semibold text-ink shadow-premium ring-1 ring-primary-100/40 transition-all hover:-translate-y-0.5 hover:shadow-premium-lg hover:ring-primary-300"
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep('brand')} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate2 transition-colors hover:text-primary-600">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  </motion.div>
                )}

                {/* Step 4: year */}
                {step === 'year' && (
                  <motion.div key="year" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h3 className="text-xl font-bold text-ink">Select the year of manufacture</h3>
                    <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4">
                      {YEARS.map((y) => (
                        <button
                          key={y}
                          onClick={() => pick(y, setYear, 'fuel')}
                          className="rounded-xl bg-cream px-3 py-2.5 text-sm font-semibold text-ink shadow-premium ring-1 ring-primary-100/40 transition-all hover:-translate-y-0.5 hover:shadow-premium-lg hover:ring-primary-300"
                        >
                          {y}
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep('model')} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate2 transition-colors hover:text-primary-600">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  </motion.div>
                )}

                {/* Step 5: fuel */}
                {step === 'fuel' && (
                  <motion.div key="fuel" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h3 className="text-xl font-bold text-ink">Select fuel type</h3>
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {FUELS[vehicle]?.map((f) => (
                        <button
                          key={f}
                          onClick={() => {
                            setFuel(f);
                            const rec = recommend(vehicle, model, f, year);
                            setResult(rec);
                            setStep('result');
                            supabase.from('enquiries').insert({
                              type: 'battery_finder',
                              message: `Battery Finder: ${vehicle}/${brand}/${model}/${year}/${f} → ${rec.title} (${rec.capacity})`,
                            });
                          }}
                          className="rounded-xl bg-cream px-4 py-3 text-sm font-semibold text-ink shadow-premium ring-1 ring-primary-100/40 transition-all hover:-translate-y-0.5 hover:shadow-premium-lg hover:ring-primary-300"
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setStep('year')} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate2 transition-colors hover:text-primary-600">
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
                        Recommended For Your {brand}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold text-ink">{result.title}</h3>
                    <p className="mt-2 text-sm text-slate2">{result.note}</p>

                    <div className="mt-5 rounded-2xl bg-primary-50 p-4">
                      <p className="text-xs uppercase tracking-wider text-primary-500">Recommended Capacity</p>
                      <p className="mt-1 text-lg font-bold text-primary-700">{result.capacity}</p>
                    </div>

                    {/* matching batteries */}
                    {recommendedBatteries.length > 0 && (
                      <div className="mt-6">
                        <p className="text-sm font-semibold text-ink">Compatible batteries in stock:</p>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          {recommendedBatteries.map((b) => (
                            <div key={b!.id} className="flex items-center gap-3 rounded-2xl bg-cream p-3 ring-1 ring-primary-100/40">
                              <img src={b!.image} alt={b!.name} className="h-14 w-14 flex-shrink-0 rounded-xl object-cover" />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-bold text-ink">{b!.name}</p>
                                <p className="text-xs text-slate2">{b!.warranty} warranty</p>
                                <p className="text-sm font-bold text-primary-700">{formatINR(b!.price)}</p>
                              </div>
                              <a href="#shop-batteries" className="rounded-lg gradient-blue-green px-3 py-2 text-xs font-semibold text-white">
                                View
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={`${WHATSAPP_LINK}&text=${encodeURIComponent(`Battery Finder result: ${result.title} for my ${brand} ${model} (${year}, ${fuel}). Please confirm availability and price.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl gradient-blue-green px-5 py-3 text-sm font-semibold text-white shadow-premium transition-transform hover:scale-105"
                      >
                        <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
                      </a>
                      <a
                        href={`tel:${COMPANY.phoneRaw}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary-600 shadow-premium ring-1 ring-primary-100 transition-transform hover:scale-105"
                      >
                        <Phone className="h-4 w-4" /> Call for Price
                      </a>
                      <button onClick={reset} className="inline-flex items-center gap-2 rounded-xl bg-primary-50 px-5 py-3 text-sm font-semibold text-primary-600 transition-colors hover:bg-primary-100">
                        <RotateCcw className="h-4 w-4" /> Find Again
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
