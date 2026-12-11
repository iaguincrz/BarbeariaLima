import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

interface CameraDepthSectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

/**
 * Wraps a section with a simulated subtle camera-depth scroll transition
 * using CSS 3D perspective while gracefully simplifying on low-power devices
 * and respecting prefers-reduced-motion.
 */
export function CameraDepthSection({
  id,
  className = '',
  children,
}: CameraDepthSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion, canUseHeavyParallax } = useMotionCapabilities();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0.975, 1, 1, 0.985]);
  const rotateX = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [2.4, 0, 0, -1.5]);
  const y = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [20, 0, 0, -12]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`scroll-mt-16 [perspective:1400px] ${className}`.trim()}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : canUseHeavyParallax
              ? { scale, rotateX, y, transformStyle: 'preserve-3d' }
              : { y }
        }
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
