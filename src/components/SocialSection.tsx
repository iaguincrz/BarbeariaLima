import { motion } from 'motion/react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND_INFO } from '../data/siteConfig';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { CameraDepthSection } from './CameraDepthSection';
import { MagneticButton } from './MagneticButton';

export function SocialSection() {
  const { prefersReducedMotion } = useMotionCapabilities();

  return (
    <CameraDepthSection id="redes-sociais" className="border-b border-white/10 bg-[#050505]/25">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-6 border border-white/15 bg-[#0b0b0b] p-6 transition-colors duration-300 hover:border-white/30 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">
              06. Redes Sociais
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-white uppercase sm:text-3xl">
              Acompanhe no Instagram
            </h2>
            <p className="text-sm text-neutral-400">
              Novos cortes, rotina e atualizações em {BRAND_INFO.instagramHandle}.
            </p>
          </div>

          <MagneticButton
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            strength={0.2}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-white bg-transparent px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-white hover:text-[#050505] sm:w-auto"
          >
            <Instagram
              className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            <span>Seguir {BRAND_INFO.instagramHandle}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </MagneticButton>
        </motion.div>
      </div>
    </CameraDepthSection>
  );
}
