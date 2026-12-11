import { motion, useScroll, useSpring } from 'motion/react';
import { BRAND_INFO } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050505]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element Brand Logo */}
        <a
          href="#inicio"
          aria-label={BRAND_INFO.name}
          className="inline-flex items-center whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80"
        >
          <BrandLogo className="h-9 w-auto object-contain sm:h-10" />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 text-sm font-medium text-neutral-400 md:flex"
        >
          <a
            href="#sobre"
            className="whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-8"
          >
            Sobre
          </a>
          <a
            href="#galeria"
            className="whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-8"
          >
            Galeria
          </a>
          <a
            href="#servicos"
            className="whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-8"
          >
            Serviços
          </a>
          <a
            href="#localizacao"
            className="whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-8"
          >
            Localização
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <MagneticButton
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            sheen
            strength={0.18}
            className="inline-flex min-h-[40px] items-center justify-center border border-white bg-white px-4 py-2 text-xs font-semibold tracking-wider text-[#050505] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-neutral-200"
          >
            <span className="relative z-10">Agendar</span>
          </MagneticButton>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-white/80"
      />
    </header>
  );
}
