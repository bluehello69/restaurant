import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, Star, Clock, MapPin } from 'lucide-react';
import { restaurant } from '../data/restaurant';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2400&q=80';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-screen items-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-20">
        <img
          src={HERO_IMAGE}
          alt="A warmly lit dining table at Holy Belly"
          loading="eager"
          fetchpriority="high"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Layered overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950/70 via-ink-950/55 to-ink-950" />
      <div className="absolute inset-0 -z-10 vignette" />
      <div className="absolute inset-0 -z-10 grain opacity-40" />

      {/* Decorative spice glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-gold-500/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-[480px] w-[480px] rounded-full bg-orange-700/10 blur-[160px]" />

      <motion.div
        style={{ opacity, y: titleY }}
        className="container-luxe relative z-10 flex flex-col items-start gap-8 pt-40 pb-32 sm:gap-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap items-center gap-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.32em] text-gold-200">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-300" />
            </span>
            Open Now · Closes 11 PM
          </span>
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-cream/70">
            <Star className="h-3.5 w-3.5 fill-gold-300 text-gold-300" />
            {restaurant.rating} · {restaurant.reviewCount} reviews
          </span>
        </motion.div>

        <div className="flex flex-col gap-4">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-bengali text-xl tracking-wide text-gold-200 sm:text-2xl"
          >
            {restaurant.nameBengali}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="heading-display text-[clamp(3.2rem,9vw,8rem)] font-medium leading-[0.92] text-cream"
          >
            Holy
            <br />
            <span className="italic text-gold-200">Belly</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg"
          >
            Crispy fish, garlic flavours, biryani served with soul — Kamalgazi&rsquo;s
            most loved kitchen for the family table and the late night craving.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap items-center gap-4"
        >
          <button onClick={() => scrollTo('contact')} className="btn-gold">
            Reserve a Table
          </button>
          <button onClick={() => scrollTo('menu')} className="btn-outline">
            View the Menu
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid w-full max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md sm:grid-cols-3"
        >
          <Stat
            icon={<MapPin className="h-4 w-4" />}
            label="Find us"
            value="Kamalgazi · Narendrapur"
          />
          <Stat
            icon={<Clock className="h-4 w-4" />}
            label="Hours"
            value="11 AM – 11 PM"
          />
          <Stat
            icon={<Star className="h-4 w-4" />}
            label="Per person"
            value={restaurant.priceRange.replace(' per person', '')}
          />
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="group absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-cream/60 hover:text-cream"
        aria-label="Scroll to about section"
      >
        Scroll
        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition group-hover:border-gold-400/60">
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </span>
      </motion.button>
    </section>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="flex items-center gap-4 bg-ink-950/40 px-5 py-4">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-400/10 text-gold-300">
        {icon}
      </span>
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-[0.3em] text-cream/50">{label}</span>
        <span className="text-sm text-cream">{value}</span>
      </div>
    </div>
  );
}
