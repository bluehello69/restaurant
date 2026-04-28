import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { menu } from '../data/restaurant';
import SectionHeading from '../components/SectionHeading';

export default function Menu() {
  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-ink-900 py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-gold-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-orange-700/10 blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 grain opacity-15" />

      <div className="container-luxe relative">
        <SectionHeading
          eyebrow="Signature Plates"
          title="The kitchen in eight bites."
          kicker="Hand-picked from our most ordered. Every dish is built fresh — wok-fired or coal-grilled to order."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            visible: { transition: { staggerChildren: 0.07 } },
          }}
          className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {menu.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </motion.div>

        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <p className="max-w-md text-sm text-cream/60">
            Our full menu features over 80 dishes — from coal-grilled tandoor to wok-fired
            Chinese to Sunday biryani.
          </p>
          <a
            href="https://www.swiggy.com/"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            Order on Swiggy
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function MenuCard({ item }) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/5 bg-ink-950/60 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold-400/40 hover:shadow-[0_30px_80px_-30px_rgba(218,184,106,0.25)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-ink-950/80 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-gold-200 backdrop-blur">
          {item.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="heading-display text-xl text-cream">{item.name}</h3>
          <span className="font-display text-base text-gold-200">{item.price}</span>
        </div>
        <p className="text-sm leading-relaxed text-cream/60">{item.description}</p>
      </div>
    </motion.article>
  );
}
