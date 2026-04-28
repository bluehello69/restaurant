import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '../data/restaurant';
import SectionHeading from '../components/SectionHeading';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(id);
  }, [paused]);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[index];

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-ink-900 py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0 grain opacity-15" />
      <div className="pointer-events-none absolute -top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[160px]" />

      <div className="container-luxe relative">
        <SectionHeading
          eyebrow="In Their Words"
          title="442 reviews. One thing in common."
          kicker="Real words from our guests on Google. We read every one."
        />

        <div
          className="relative mx-auto mt-20 max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Quote className="mx-auto mb-8 h-10 w-10 text-gold-300/60" />

          <div className="relative min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-6 flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-300 text-gold-300" />
                  ))}
                </div>

                <p className="font-display text-2xl italic leading-snug text-cream/90 text-balance sm:text-3xl">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="mt-10 flex flex-col items-center">
                  <span className="text-base font-medium text-cream">{t.name}</span>
                  <span className="mt-1 text-[11px] uppercase tracking-[0.28em] text-gold-300/80">
                    {t.role}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-cream/80 transition hover:border-gold-400/60 hover:text-cream"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-8 bg-gold-300' : 'w-1.5 bg-white/15'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-cream/80 transition hover:border-gold-400/60 hover:text-cream"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
