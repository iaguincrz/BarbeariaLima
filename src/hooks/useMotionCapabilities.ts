import { useEffect, useState } from 'react';

export interface MotionCapabilities {
  prefersReducedMotion: boolean;
  hasFinePointer: boolean;
  isLowPowerDevice: boolean;
  canUse3DPointer: boolean;
  canUseMagnetic: boolean;
  canUseHeavyParallax: boolean;
}

const DEFAULT_CAPABILITIES: MotionCapabilities = {
  prefersReducedMotion: false,
  hasFinePointer: false,
  isLowPowerDevice: false,
  canUse3DPointer: false,
  canUseMagnetic: false,
  canUseHeavyParallax: true,
};

export function useMotionCapabilities(): MotionCapabilities {
  const [capabilities, setCapabilities] = useState<MotionCapabilities>(DEFAULT_CAPABILITIES);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: fine)');

    const evaluate = () => {
      const prefersReducedMotion = reducedQuery.matches;
      const hasFinePointer = pointerQuery.matches;

      const cores = navigator.hardwareConcurrency;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
      const isLowPowerDevice =
        (typeof cores === 'number' && cores > 0 && cores <= 4) ||
        (typeof memory === 'number' && memory > 0 && memory <= 2);

      setCapabilities({
        prefersReducedMotion,
        hasFinePointer,
        isLowPowerDevice,
        canUse3DPointer: !prefersReducedMotion && hasFinePointer && !isLowPowerDevice,
        canUseMagnetic: !prefersReducedMotion && hasFinePointer,
        canUseHeavyParallax: !prefersReducedMotion && !isLowPowerDevice,
      });
    };

    evaluate();

    reducedQuery.addEventListener('change', evaluate);
    pointerQuery.addEventListener('change', evaluate);

    return () => {
      reducedQuery.removeEventListener('change', evaluate);
      pointerQuery.removeEventListener('change', evaluate);
    };
  }, []);

  return capabilities;
}
