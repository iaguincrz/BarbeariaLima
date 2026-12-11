import { useRef, useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { User } from 'lucide-react';
import { ABOUT_CONTENT, BRAND_INFO } from '../data/siteConfig';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { CameraDepthSection } from './CameraDepthSection';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const { canUse3DPointer, canUseHeavyParallax, prefersReducedMotion } =
    useMotionCapabilities();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  // Window parallax inside the portrait container
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const imageParallaxScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.06, 1.12]);

  // Subtle 3D tilt on desktop hover
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canUse3DPointer || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(normX * 7);
    rawRotateX.set(-normY * 7);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <CameraDepthSection id="sobre" className="border-b border-white/10 bg-[#0a0a0a]/35">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column with Parallax & 3D Framing */}
          <motion.div
            ref={frameRef}
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={
              canUse3DPointer
                ? { rotateX, rotateY, transformPerspective: 1000 }
                : undefined
            }
            className="lg:col-span-5 will-change-transform"
          >
            <div className="group relative aspect-[3/4] w-full overflow-hidden border border-white/15 bg-[#121212] transition-colors duration-300 hover:border-white/35 lg:h-full">
              {!imgError ? (
                <>
                  <motion.img
                    src={ABOUT_CONTENT.imageSrc}
                    alt={ABOUT_CONTENT.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    style={
                      prefersReducedMotion
                        ? undefined
                        : canUseHeavyParallax
                          ? { y: imageParallaxY, scale: imageParallaxScale }
                          : { y: imageParallaxY }
                    }
                    className="h-full w-full object-cover object-top will-change-transform"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/45 via-transparent to-transparent"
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

          {/* Editorial Bio Column with Staggered Reveal */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase"
            >
              01. Sobre mim
            </motion.p>

            <div className="mt-4 overflow-hidden">
              <motion.h2
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-semibold tracking-tight text-white [text-wrap:balance]"
              >
                {ABOUT_CONTENT.title}
              </motion.h2>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-2xl text-base leading-[1.75] text-neutral-300 sm:text-lg"
            >
              {ABOUT_CONTENT.description}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6 text-xs text-neutral-400 sm:text-sm"
            >
              <span className="font-medium text-white">{BRAND_INFO.barberName}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND_INFO.profession}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND_INFO.slogan}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </CameraDepthSection>
  );
}
