import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO, HERO_CONTENT } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

const QUICK_LINKS = [
  { label: 'Sobre Iago', href: '#sobre' },
  { label: 'Galeria de Cortes', href: '#galeria' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Localização', href: '#localizacao' },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section ref={sectionRef} id="inicio" className="border-b border-white/10">
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Centered Minimalist Brand Presentation */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <BrandLogo
            className="h-auto w-full max-w-[340px] object-contain sm:max-w-[440px] md:max-w-[520px] lg:max-w-[580px]"
            fallbackClassName="font-display text-4xl font-semibold tracking-wider text-white uppercase sm:text-5xl"
          />

          <h1 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.06] font-semibold tracking-tight text-white uppercase [text-wrap:balance]">
            {HERO_CONTENT.headline}
          </h1>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-white px-8 py-3.5 text-sm font-semibold tracking-wider text-[#050505] uppercase whitespace-nowrap shrink-0 transition-transform duration-200 hover:bg-neutral-200 active:scale-[0.99] sm:w-auto"
            >
              <span>{HERO_CONTENT.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full items-center justify-center border border-white/20 px-6 py-3.5 text-xs font-medium tracking-wider text-neutral-200 uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:text-white sm:w-auto"
            >
              Instagram {BRAND_INFO.instagramHandle}
            </a>
          </div>
        </motion.div>

        {/* Full-Width Link-in-Bio Quick Access Strip */}
        <motion.nav
          aria-label="Atalhos rápidos"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 border-t border-l border-white/10 sm:grid-cols-4 lg:mt-16"
        >
          {QUICK_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex min-h-[52px] items-center justify-between border-r border-b border-white/10 bg-[#080808] px-4 py-3.5 text-sm font-medium text-neutral-300 transition-colors duration-200 hover:bg-[#121212] hover:text-white sm:px-5"
            >
              <span className="truncate">
                <span className="mr-2 font-mono text-xs text-neutral-500 tabular-nums">
                  0{idx + 1}
                </span>
                {item.label}
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </a>
          ))}
        </motion.nav>
      </div>
    </section>
  );
}
