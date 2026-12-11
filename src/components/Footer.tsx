import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/siteConfig';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';

export function Footer() {
  const { prefersReducedMotion } = useMotionCapabilities();

  return (
    <footer className="bg-[#050505]/40">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
          <div>
            <BrandLogo
              className="h-14 w-auto object-contain sm:h-16"
              fallbackClassName="font-display text-2xl font-semibold tracking-wider text-white uppercase"
            />
            <p className="mt-3 text-sm text-neutral-400">
              {BRAND_INFO.slogan}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-neutral-300">
            <MagneticButton
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={0.14}
              className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-8"
            >
              <span>Instagram</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={0.14}
              className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-8"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs text-neutral-500">
          <p>
            {BRAND_INFO.name} · {BRAND_INFO.instagramHandle}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
