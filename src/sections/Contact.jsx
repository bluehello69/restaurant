import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import SectionHeading from '../components/SectionHeading';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '19:00',
  guests: 2,
  notes: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please tell us your name';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      next.email = 'Enter a valid email';
    if (form.phone && !/^[+\d\s-]{7,}$/.test(form.phone))
      next.phone = 'Enter a valid phone';
    if (!form.date) next.date = 'Pick a date';
    if (!form.guests || form.guests < 1) next.guests = 'At least 1 guest';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // Simulated submit — wire up to your reservation backend or email service
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setSubmitted(true);
    setForm(initialForm);
    setTimeout(() => setSubmitted(false), 6000);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink-950 py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0 grain opacity-15" />
      <div className="container-luxe relative">
        <SectionHeading
          eyebrow="Reserve & Visit"
          title="A table is ready for you."
          kicker="Send us a reservation request, or simply arrive — we keep our doors warm from 11 AM to 11 PM."
        />

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            onSubmit={onSubmit}
            noValidate
            className="rounded-3xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-md sm:p-10 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Name"
                error={errors.name}
                input={
                  <input
                    type="text"
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Your full name"
                    className="form-input"
                    autoComplete="name"
                  />
                }
              />
              <Field
                label="Email"
                error={errors.email}
                input={
                  <input
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    className="form-input"
                    autoComplete="email"
                  />
                }
              />
              <Field
                label="Phone (optional)"
                error={errors.phone}
                input={
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="+91 9XXXX XXXXX"
                    className="form-input"
                    autoComplete="tel"
                  />
                }
              />
              <Field
                label="Guests"
                error={errors.guests}
                input={
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={form.guests}
                    onChange={update('guests')}
                    className="form-input"
                  />
                }
              />
              <Field
                label="Date"
                error={errors.date}
                input={
                  <input
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={update('date')}
                    className="form-input"
                  />
                }
              />
              <Field
                label="Time"
                input={
                  <input
                    type="time"
                    value={form.time}
                    onChange={update('time')}
                    className="form-input"
                  />
                }
              />
            </div>

            <div className="mt-5">
              <Field
                label="Special requests (optional)"
                input={
                  <textarea
                    rows={4}
                    value={form.notes}
                    onChange={update('notes')}
                    placeholder="Allergies, occasions, seating preference..."
                    className="form-input resize-none"
                  />
                }
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-cream/50">
                We&rsquo;ll confirm by email or phone within an hour.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="btn-gold disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitted ? (
                  <>
                    <Check className="h-4 w-4" /> Request Sent
                  </>
                ) : submitting ? (
                  <>
                    <span className="h-3 w-3 animate-spin rounded-full border-2 border-ink-950 border-t-transparent" />
                    Sending
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Request Reservation
                  </>
                )}
              </button>
            </div>
          </motion.form>

          {/* Info / Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-white/5 shadow-2xl shadow-black/40">
              <iframe
                src={restaurant.mapEmbedUrl}
                title="Holy Belly map"
                width="100%"
                height="320"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg) saturate(0.7)' }}
              />
              <a
                href={restaurant.mapDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 bg-ink-900 px-5 py-4 text-sm transition hover:bg-ink-800"
              >
                <span className="flex items-center gap-3 text-cream">
                  <MapPin className="h-4 w-4 text-gold-300" />
                  Get Directions
                </span>
                <span className="text-[11px] uppercase tracking-[0.28em] text-gold-300">
                  Open in Maps →
                </span>
              </a>
            </div>

            <ul className="space-y-3 rounded-3xl border border-white/5 bg-white/[0.02] p-6">
              <InfoRow
                icon={<MapPin className="h-4 w-4" />}
                label="Address"
                value={
                  <>
                    {restaurant.address.line1}
                    <br />
                    {restaurant.address.line2}
                    <br />
                    {restaurant.address.locality}, {restaurant.address.city}{' '}
                    {restaurant.address.pincode}
                  </>
                }
              />
              <InfoRow
                icon={<Phone className="h-4 w-4" />}
                label="Phone"
                value={
                  <a
                    href={`tel:${restaurant.contact.phoneRaw}`}
                    className="hover:text-gold-200"
                  >
                    {restaurant.contact.phone}
                  </a>
                }
              />
              <InfoRow
                icon={<Mail className="h-4 w-4" />}
                label="Email"
                value={
                  <a
                    href={`mailto:${restaurant.contact.email}`}
                    className="hover:text-gold-200"
                  >
                    {restaurant.contact.email}
                  </a>
                }
              />
              <InfoRow
                icon={<Clock className="h-4 w-4" />}
                label="Hours"
                value={restaurant.hours.summary}
              />
            </ul>
          </motion.div>
        </div>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 14px 16px;
          color: #f7f1e3;
          font-size: 14px;
          transition: border-color .2s, background .2s, box-shadow .2s;
          outline: none;
        }
        .form-input::placeholder { color: rgba(247,241,227,0.35); }
        .form-input:focus {
          border-color: rgba(218,184,106,0.55);
          background: rgba(255,255,255,0.05);
          box-shadow: 0 0 0 4px rgba(218,184,106,0.08);
        }
        .form-input::-webkit-calendar-picker-indicator { filter: invert(0.85); cursor: pointer; }
      `}</style>
    </section>
  );
}

function Field({ label, input, error }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] uppercase tracking-[0.28em] text-cream/55">
        {label}
      </span>
      {input}
      {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <li className="flex items-start gap-4 py-2">
      <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold-400/10 text-gold-300">
        {icon}
      </span>
      <div className="flex flex-col">
        <span className="text-[11px] uppercase tracking-[0.28em] text-cream/45">
          {label}
        </span>
        <span className="text-sm leading-relaxed text-cream/85">{value}</span>
      </div>
    </li>
  );
}
