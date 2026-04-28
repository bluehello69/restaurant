# Holy Belly · Restaurant Portfolio

A modern, sleek single-page web app for **Holy Belly** — a celebrated Indo-Chinese family restaurant in Kamalgazi, Narendrapur, Kolkata.

Built with React + Vite, Tailwind CSS, and Framer Motion. Designed for premium feel — parallax hero, scroll-triggered animations, lightbox gallery, animated testimonial carousel, reservation form with validation, and an embedded Google Map.

## Stack

- **React 18** + **Vite 5** (functional components & hooks)
- **Tailwind CSS 3** for styling
- **Framer Motion** for transitions and micro-interactions
- **Lucide React** for icons
- Single-page app with smooth scroll + intersection-observer driven nav

## Project structure

```
restaurant/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/        # Navbar, Footer, ScrollProgress, SectionHeading
│   ├── sections/          # Hero, About, Menu, Gallery, Testimonials, Contact
│   ├── hooks/             # useScrollProgress, useActiveSection
│   ├── data/              # restaurant.js — single source of truth for content
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json            # Vercel deployment
├── netlify.toml           # Netlify deployment
└── package.json
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview      # serve the production build locally
```

The static site is emitted to `dist/`.

## Deploy

### Vercel
```bash
npx vercel        # one-time link
npx vercel --prod
```
Vercel auto-detects Vite via `vercel.json`.

### Netlify
```bash
npx netlify deploy --prod
```
Or push the repo to GitHub and connect it on app.netlify.com — `netlify.toml` configures the build.

### Any static host
Run `npm run build` and serve the contents of `dist/`.

## Editing content

All restaurant data — name, hours, phone, address, menu, gallery images, reviews — lives in [src/data/restaurant.js](src/data/restaurant.js). Edit that one file to update the entire site.

## Notes

- Map embed uses Google Maps in iframe mode — no API key needed.
- The reservation form is wired to a simulated submit. Connect it to your reservation backend, Formspree, or an email service inside [src/sections/Contact.jsx](src/sections/Contact.jsx).
- Hero/About/Menu images are pulled from Unsplash. Replace the URLs in [src/data/restaurant.js](src/data/restaurant.js) and the section files with your own photography for production.
- SEO meta tags are set in [index.html](index.html) — update the OG image at `/og-image.jpg` before going live.
