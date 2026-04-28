import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { story, restaurant } from '../data/restaurant';
import SectionHeading from '../components/SectionHeading';

const ABOUT_IMAGE_1 =
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80';
const ABOUT_IMAGE_2 =
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80';

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const yImage = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);
  const yImage2 = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-ink-950 py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0 grain opacity-20" />
      <div className="container-luxe relative">
        <SectionHeading
          eyebrow={story.eyebrow}
          title={story.title}
          kicker={story.bengaliLine}
        />

        <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image collage */}
          <div className="relative lg:col-span-6">
            <motion.div
              style={{ y: yImage }}
              className="relative aspect-[4/5] overflow-hidden rounded-3xl"
            >
              <img
                src={ABOUT_IMAGE_1}
                alt="Sizzling dishes from the Holy Belly kitchen"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-ink-950/40 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              style={{ y: yImage2 }}
              className="absolute -bottom-10 -right-4 hidden h-56 w-44 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40 sm:block lg:-right-10 lg:h-64 lg:w-52"
            >
              <img
                src={ABOUT_IMAGE_2}
                alt="Chef plating a course"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="absolute -left-4 top-6 hidden h-32 w-32 items-center justify-center rounded-full border border-gold-400/40 bg-ink-900/90 text-center backdrop-blur-md sm:flex lg:-left-10 lg:h-36 lg:w-36"
            >
              <div>
                <div className="font-display text-3xl text-gold-200">{restaurant.rating}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.28em] text-cream/60">
                  Google
                  <br />
                  Rating
                </div>
              </div>
            </motion.div>
          </div>

          {/* Text */}
          <div className="lg:col-span-6 lg:pt-6">
            <div className="space-y-6 text-base leading-relaxed text-cream/75">
              {story.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03] sm:grid-cols-4"
            >
              {story.stats.map((s) => (
                <div key={s.label} className="bg-ink-900/60 px-5 py-6">
                  <dt className="font-display text-2xl text-gold-200 sm:text-3xl">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-[11px] uppercase tracking-[0.28em] text-cream/55">
                    {s.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  );
}
