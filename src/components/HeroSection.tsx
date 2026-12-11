import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND_INFO, HERO_CONTENT } from '../data/siteConfig';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';

const QUICK_LINKS = [
  { label: 'Sobre Iago', href: '#sobre' },
  { label: 'Galeria de Cortes', href: '#galeria' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Localização', href: '#localizacao' },
];

const HEADLINE_WORDS = HERO_CONTENT.headline.split(' ');

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { canUse3DPointer, canUseHeavyParallax, prefersReducedMotion } =
    useMotionCapabilities();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const logoParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const spotlightY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const stageRotateXScroll = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.28]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rawLogoShiftX = useMotionValue(0);
  const rawLogoShiftY = useMotionValue(0);

  const smoothRotateY = useSpring(pointerX, { stiffness: 120, damping: 20, mass: 0.6 });
  const smoothRotateX = useSpring(pointerY, { stiffness: 120, damping: 20, mass: 0.6 });
  const logoShiftX = useSpring(rawLogoShiftX, { stiffness: 140, damping: 22 });
  const logoShiftY = useSpring(rawLogoShiftY, { stiffness: 140, damping: 22 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!canUse3DPointer || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    pointerX.set(normX * 8);
    pointerY.set(-normY * 6);
    rawLogoShiftX.set(normX * 14);
    rawLogoShiftY.set(normY * 10);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    rawLogoShiftX.set(0);
    rawLogoShiftY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-white/10 [perspective:1400px]"
    >
      {/* Subtle Monochrome Studio Depth Lighting */}
      <motion.div
        aria-hidden="true"
        style={canUseHeavyParallax ? { y: spotlightY } : undefined}
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-[420px] max-w-3xl bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.065)_0%,rgba(5,5,5,0)_68%)]"
      />

      {/* Subtle Architectural Depth Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 78%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Centered Minimalist 3D Brand Stage */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: contentY,
                  opacity: contentOpacity,
                  rotateX: canUse3DPointer ? smoothRotateX : canUseHeavyParallax ? stageRotateXScroll : 0,
                  rotateY: canUse3DPointer ? smoothRotateY : 0,
                  transformStyle: 'preserve-3d',
                }
          }
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          {/* Elevated 3D Brand Logo Layer */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: logoParallaxY, transformStyle: 'preserve-3d' }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center will-change-transform"
          >
            <motion.div
              style={
                canUse3DPointer
                  ? { x: logoShiftX, y: logoShiftY, z: 42 }
                  : undefined
              }
              className="flex justify-center will-change-transform"
            >
              <BrandLogo
                className="h-auto w-full max-w-[340px] object-contain sm:max-w-[440px] md:max-w-[520px] lg:max-w-[580px]"
                fallbackClassName="font-display text-4xl font-semibold tracking-wider text-white uppercase sm:text-5xl"
              />
            </motion.div>
          </motion.div>

          {/* Staggered Editorial Headline Reveal */}
          <h1
            aria-label={HERO_CONTENT.headline}
            className="mt-4 flex flex-wrap justify-center gap-x-[0.26em] gap-y-1 font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.06] font-semibold tracking-tight text-white uppercase"
            style={canUse3DPointer ? { transform: 'translateZ(26px)' } : undefined}
          >
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-0.5">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.14 + idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block will-change-transform"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Magnetic Primary Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            style={canUse3DPointer ? { z: 34 } : undefined}
            className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
          >
            <MagneticButton
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              sheen
              strength={0.22}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-white px-8 py-3.5 text-sm font-semibold tracking-wider text-[#050505] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-neutral-200 sm:w-auto"
            >
              <span className="relative z-10">{HERO_CONTENT.ctaLabel}</span>
              <ArrowUpRight
                className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>

            <MagneticButton
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={0.18}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 border border-white/20 bg-[#070707]/80 px-6 py-3.5 text-xs font-medium tracking-wider text-neutral-200 uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:bg-[#111111] hover:text-white sm:w-auto"
            >
              <Instagram
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>Instagram {BRAND_INFO.instagramHandle}</span>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Full-Width Link-in-Bio Quick Access Strip */}
        <motion.nav
          aria-label="Atalhos rápidos"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 border-t border-l border-white/10 sm:grid-cols-4 lg:mt-16"
        >
          {QUICK_LINKS.map((item, idx) => (
            <motion.a
              key={item.href}
              href={item.href}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.42,
                delay: 0.08 + idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex min-h-[52px] items-center justify-between border-r border-b border-white/10 bg-[#080808] px-4 py-3.5 text-sm font-medium text-neutral-300 transition-colors duration-200 hover:bg-[#121212] hover:text-white sm:px-5"
            >
              <span className="truncate transition-transform duration-200 group-hover:translate-x-0.5">
                <span className="mr-2 font-mono text-xs text-neutral-500 tabular-nums">
                  0{idx + 1}
                </span>
                {item.label}
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </motion.a>
          ))}
        </motion.nav>
      </div>
    </section>
  );
}
