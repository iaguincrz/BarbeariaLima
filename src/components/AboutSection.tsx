import { useState } from 'react';
import { motion } from 'motion/react';
import { User } from 'lucide-react';
import { ABOUT_CONTENT, BRAND_INFO } from '../data/siteConfig';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="sobre" className="scroll-mt-16 border-b border-white/10 bg-[#080808]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/15 bg-[#121212] lg:h-full">
              {!imgError ? (
                <>
                  <img
                    src={ABOUT_CONTENT.imageSrc}
                    alt={ABOUT_CONTENT.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/40 via-transparent to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#121212] p-8 text-center">
                  <User className="h-8 w-8 text-neutral-500" aria-hidden="true" />
                  <span className="font-display text-lg text-neutral-300 uppercase">
                    {BRAND_INFO.barberName}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Editorial Bio Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">
              01. Sobre mim
            </p>

            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-semibold tracking-tight text-white [text-wrap:balance]">
              {ABOUT_CONTENT.title}
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-[1.75] text-neutral-300 sm:text-lg">
              {ABOUT_CONTENT.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6 text-xs text-neutral-400 sm:text-sm">
              <span className="font-medium text-white">{BRAND_INFO.barberName}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND_INFO.profession}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND_INFO.slogan}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
