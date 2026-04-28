import { Facebook, Instagram, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { restaurant } from '../data/restaurant';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-ink-900">
      <div className="pointer-events-none absolute inset-0 grain opacity-30" />
      <div className="container-luxe relative grid gap-12 py-20 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/40 bg-gold-400/5">
              <span className="font-display text-lg leading-none text-gold-300">H</span>
            </span>
            <span className="font-display text-xl text-cream">{restaurant.name}</span>
          </div>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/60">
            {restaurant.shortDescription}
          </p>
          <p className="mt-6 font-bengali text-lg text-gold-200">{restaurant.nameBengali}</p>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.32em] text-gold-300">Visit</h4>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <span>
                {restaurant.address.line1}
                <br />
                {restaurant.address.locality}
                <br />
                {restaurant.address.city} {restaurant.address.pincode}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gold-300" />
              <a
                href={`tel:${restaurant.contact.phoneRaw}`}
                className="hover:text-gold-200"
              >
                {restaurant.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <UtensilsCrossed className="h-4 w-4 text-gold-300" />
              <span>{restaurant.hours.summary}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.32em] text-gold-300">Follow</h4>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li>
              <a
                href={restaurant.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:text-gold-200"
              >
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </li>
            <li>
              <a
                href={restaurant.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:text-gold-200"
              >
                <Facebook className="h-4 w-4" /> Facebook
              </a>
            </li>
            <li>
              <a
                href={restaurant.social.swiggy}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:text-gold-200"
              >
                <UtensilsCrossed className="h-4 w-4" /> Order on Swiggy
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-luxe flex flex-col items-start justify-between gap-3 py-6 text-xs text-cream/40 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {restaurant.name}. Made with soul in Kolkata.
          </span>
          <span className="uppercase tracking-[0.28em]">{restaurant.address.plusCode}</span>
        </div>
      </div>
    </footer>
  );
}
