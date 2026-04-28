import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { useActiveSection } from '../hooks/useActiveSection';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Visit' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_LINKS.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNav = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/5 bg-ink-950/80 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-luxe flex h-20 items-center justify-between">
          <button
            onClick={() => handleNav('home')}
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Holy Belly home"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/40 bg-gold-400/5 transition-colors group-hover:border-gold-400">
              <span className="font-display text-lg leading-none text-gold-300 group-hover:text-gold-200">
                H
              </span>
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-base text-cream">{restaurant.name}</span>
              <span className="text-[10px] uppercase tracking-[0.32em] text-gold-300/80">
                Kamalgazi · Est.
              </span>
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNav(link.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] transition-colors ${
                    active === link.id
                      ? 'text-gold-300'
                      : 'text-cream/70 hover:text-cream'
                  }`}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 bottom-1 h-px bg-gold-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${restaurant.contact.phoneRaw}`}
              className="hidden h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 text-xs uppercase tracking-[0.22em] text-cream/80 transition hover:border-gold-400/60 hover:text-gold-200 md:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              {restaurant.contact.phone}
            </a>
            <button
              onClick={() => handleNav('contact')}
              className="hidden lg:inline-flex btn-gold"
            >
              Reserve
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-cream/80 transition hover:border-gold-400/60 hover:text-cream lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-luxe flex h-20 items-center justify-between">
              <span className="font-display text-cream">{restaurant.name}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-cream/80"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.06 } },
              }}
              className="container-luxe mt-10 flex flex-col gap-3"
            >
              {NAV_LINKS.map((link) => (
                <motion.li
                  key={link.id}
                  variants={{
                    hidden: { opacity: 0, x: 24 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  <button
                    onClick={() => handleNav(link.id)}
                    className="flex w-full items-baseline justify-between border-b border-white/5 py-5 text-left"
                  >
                    <span className="font-display text-3xl text-cream">{link.label}</span>
                    <span className="text-[10px] uppercase tracking-[0.32em] text-gold-300">
                      0{NAV_LINKS.indexOf(link) + 1}
                    </span>
                  </button>
                </motion.li>
              ))}
            </motion.ul>
            <div className="container-luxe mt-10 flex flex-col gap-4">
              <a
                href={`tel:${restaurant.contact.phoneRaw}`}
                className="btn-outline w-full"
              >
                <Phone className="h-4 w-4" /> {restaurant.contact.phone}
              </a>
              <button onClick={() => handleNav('contact')} className="btn-gold w-full">
                Reserve a Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
