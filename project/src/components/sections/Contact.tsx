import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Navigation,
  Send,
  CheckCircle2,
  Loader2,
  Calendar,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { COMPANY, WHATSAPP_LINK } from '@/data/content';
import { SectionHeading, Reveal } from '../ui/Primitives';

const SERVICE_TYPES = [
  'Battery Purchase',
  'Battery Replacement',
  'Emergency Doorstep Service',
  'UPS Installation / Repair',
  'Inverter Installation / Repair',
  'Solar Installation',
  'AMC Enquiry',
  'Battery Health Check',
  'Other',
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: SERVICE_TYPES[0],
    message: '',
  });
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setStatus('loading');
    try {
      const { error } = await supabase.from('enquiries').insert({
        type: 'service_booking',
        name: form.name,
        phone: form.phone,
        service_type: form.service,
        message: form.message,
      });
      if (error) throw error;
      setStatus('success');
      setForm({ name: '', phone: '', service: SERVICE_TYPES[0], message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const fullAddress = Object.values(COMPANY.address).join(', ');

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24">
      <motion.div
        className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-primary-100/40 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title={
            <>
              Let's Power Your <span className="text-gradient-blue">Next Project</span>
            </>
          }
          subtitle="Book a service, request a callback, or just drop in. We are open 24 hours, every day — because power problems do not wait for business hours."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* left: contact info + form */}
          <div className="flex flex-col gap-6">
            {/* contact cards */}
            <Reveal>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="group flex flex-col gap-2 rounded-2xl bg-primary-50 p-5 ring-1 ring-primary-100 transition-all hover:-translate-y-1 hover:shadow-premium"
                >
                  <Phone className="h-5 w-5 text-primary-600" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate2">Call Now</span>
                  <span className="text-sm font-bold text-ink">{COMPANY.phone}</span>
                </a>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 rounded-2xl bg-secondary-50 p-5 ring-1 ring-secondary-100 transition-all hover:-translate-y-1 hover:shadow-premium"
                >
                  <MessageCircle className="h-5 w-5 text-secondary-600" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate2">WhatsApp</span>
                  <span className="text-sm font-bold text-ink">Chat with us</span>
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="group flex flex-col gap-2 rounded-2xl bg-accent-50 p-5 ring-1 ring-accent-100 transition-all hover:-translate-y-1 hover:shadow-premium"
                >
                  <Mail className="h-5 w-5 text-accent-600" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate2">Email Us</span>
                  <span className="break-all text-sm font-bold text-ink">{COMPANY.email}</span>
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.mapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 rounded-2xl bg-primary-50 p-5 ring-1 ring-primary-100 transition-all hover:-translate-y-1 hover:shadow-premium"
                >
                  <Navigation className="h-5 w-5 text-primary-600" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate2">Directions</span>
                  <span className="text-sm font-bold text-ink">Get Directions</span>
                </a>
              </div>
            </Reveal>

            {/* address + hours */}
            <Reveal delay={0.08}>
              <div className="rounded-2xl bg-cream p-6 ring-1 ring-primary-100/40">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary-600" />
                  <div>
                    <p className="text-sm font-bold text-ink">Our Address</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate2">
                      {COMPANY.address.line1}, {COMPANY.address.line2},{' '}
                      {COMPANY.address.line3}, {COMPANY.address.line4},{' '}
                      {COMPANY.address.line5}, {COMPANY.address.line6},{' '}
                      {COMPANY.address.line7}, {COMPANY.address.line8}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3 border-t border-primary-100/50 pt-4">
                  <Clock className="h-5 w-5 flex-shrink-0 text-secondary-600" />
                  <div>
                    <p className="text-sm font-bold text-ink">Business Hours</p>
                    <p className="text-sm text-slate2">{COMPANY.hours} · Every day</p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* booking form */}
            <Reveal delay={0.16}>
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-white p-6 shadow-premium-lg ring-1 ring-primary-100/40"
              >
                <div className="mb-5 flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl gradient-blue-green">
                    <Calendar className="h-4 w-4 text-white" />
                  </span>
                  <h3 className="text-lg font-bold text-ink">Book a Service / Request Callback</h3>
                </div>

                <div className="grid gap-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-primary-100 bg-cream px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-slate2/50 focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="90000 00000"
                      className="w-full rounded-xl border border-primary-100 bg-cream px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-slate2/50 focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate2">
                      Service Needed
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full rounded-xl border border-primary-100 bg-cream px-4 py-3 text-sm text-ink outline-none transition-all focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
                    >
                      {SERVICE_TYPES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate2">
                      Message (optional)
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your requirement, vehicle model, location, etc."
                      className="w-full resize-none rounded-xl border border-primary-100 bg-cream px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-slate2/50 focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading' || status === 'success'}
                    className="flex w-full items-center justify-center gap-2 rounded-xl gradient-blue-green px-5 py-3.5 text-sm font-semibold text-white shadow-premium transition-all hover:shadow-premium-lg disabled:opacity-70"
                  >
                    {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
                    {status === 'success' && <CheckCircle2 className="h-4 w-4" />}
                    {status === 'idle' && <Send className="h-4 w-4" />}
                    {status === 'error' && <Send className="h-4 w-4" />}
                    {status === 'loading'
                      ? 'Booking…'
                      : status === 'success'
                      ? 'Booked! We will call you soon.'
                      : status === 'error'
                      ? 'Something went wrong. Please call us.'
                      : 'Book Service / Request Callback'}
                  </button>

                  {status === 'success' && (
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-center gap-1.5 text-sm font-medium text-secondary-600"
                    >
                      <CheckCircle2 className="h-4 w-4" /> Thank you! Our team will call you shortly.
                    </motion.p>
                  )}
                  {status === 'error' && (
                    <p className="text-center text-sm font-medium text-red-500">
                      Could not submit. Please call {COMPANY.phone}.
                    </p>
                  )}
                </div>
              </form>
            </Reveal>
          </div>

          {/* right: map */}
          <Reveal delay={0.12}>
            <div className="sticky top-28 flex h-full flex-col gap-4">
              <div className="overflow-hidden rounded-3xl shadow-premium-lg ring-1 ring-primary-100/40">
                <iframe
                  title="AM Enterprises location map"
                  src={COMPANY.mapsEmbed}
                  className="h-[420px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-primary-50 px-5 py-3 text-sm font-semibold text-primary-600 ring-1 ring-primary-100 transition-colors hover:bg-primary-100"
              >
                <Navigation className="h-4 w-4" /> Open in Google Maps
              </a>
              <p className="px-2 text-center text-xs text-slate2">{fullAddress}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
