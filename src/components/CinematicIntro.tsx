import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_INFO } from '../data/siteConfig';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { BrandLogo } from './BrandLogo';

const INTRO_STORAGE_KEY = 'barbearia_lima_intro_seen_v1';

export function CinematicIntro() {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    try {
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors safely
    }
  };

  useEffect(() => {
    if (prefersReducedMotion && visible) {
      dismiss();
      return;
    }
    if (!visible) return;

    const timer = window.setTimeout(() => {
      dismiss();
    }, 1150);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          onClick={dismiss}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#050505] px-6 select-none"
        >
          {/* Subtle Monochrome Radial Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,rgba(5,5,5,0)_58%)]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.04, y: -10 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center text-center"
          >
            <BrandLogo
              className="h-auto w-full max-w-[260px] object-contain sm:max-w-[340px]"
              fallbackClassName="font-display text-3xl font-semibold tracking-wider text-white uppercase sm:text-4xl"
            />

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 h-[1px] w-40 origin-center bg-gradient-to-r from-transparent via-white/70 to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-xs tracking-[0.28em] text-neutral-400 uppercase"
            >
              {BRAND_INFO.slogan}
            </motion.p>
          </motion.div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
            className="absolute right-5 bottom-6 min-h-[44px] px-3 text-[11px] font-medium tracking-[0.2em] text-neutral-500 uppercase transition-colors hover:text-white sm:right-8 sm:bottom-8"
          >
            Pular introdução
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
