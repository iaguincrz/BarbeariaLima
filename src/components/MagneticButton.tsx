import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';

interface BaseMagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  tiltStrength?: number;
  sheen?: boolean;
}

type MagneticLinkProps = BaseMagneticProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: 'a';
  };

type MagneticButtonElementProps = BaseMagneticProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as: 'button';
  };

export type MagneticButtonProps = MagneticLinkProps | MagneticButtonElementProps;

const SPRING_CONFIG = { stiffness: 260, damping: 20, mass: 0.4 };

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className = '',
    strength = 0.24,
    tiltStrength = 5,
    sheen = false,
    as = 'a',
    ...rest
  } = props;

  const elementRef = useRef<HTMLElement | null>(null);
  const { canUseMagnetic, canUse3DPointer, prefersReducedMotion } = useMotionCapabilities();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);
  const rotateX = useSpring(rawRotateX, SPRING_CONFIG);
  const rotateY = useSpring(rawRotateY, SPRING_CONFIG);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!canUseMagnetic || !elementRef.current) return;
    const rect = elementRef.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);

    const maxOffset = 12;
    const clampedX = Math.max(-maxOffset, Math.min(maxOffset, offsetX * strength));
    const clampedY = Math.max(-maxOffset, Math.min(maxOffset, offsetY * strength));

    rawX.set(clampedX);
    rawY.set(clampedY);

    if (canUse3DPointer && rect.width > 0 && rect.height > 0) {
      rawRotateY.set((offsetX / (rect.width / 2)) * tiltStrength);
      rawRotateX.set(-(offsetY / (rect.height / 2)) * tiltStrength);
    }
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const sheenOverlay = sheen ? (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
    />
  ) : null;

  const baseMotionStyle = canUseMagnetic
    ? { x, y, rotateX, rotateY, transformPerspective: 700 }
    : undefined;

  const combinedClassName = `group relative overflow-hidden ${className}`.trim();

  if (as === 'button') {
    const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <motion.button
        ref={(node) => {
          elementRef.current = node;
        }}
        style={baseMotionStyle}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        onMouseMove={(e) => {
          handleMouseMove(e);
          buttonProps.onMouseMove?.(e);
        }}
        onMouseLeave={(e) => {
          handleMouseLeave();
          buttonProps.onMouseLeave?.(e);
        }}
        className={combinedClassName}
        type={buttonProps.type ?? 'button'}
        onClick={buttonProps.onClick}
        aria-label={buttonProps['aria-label']}
        disabled={buttonProps.disabled}
      >
        {sheenOverlay}
        {children}
      </motion.button>
    );
  }

  const linkProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
  return (
    <motion.a
      ref={(node) => {
        elementRef.current = node;
      }}
      style={baseMotionStyle}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      onMouseMove={(e) => {
        handleMouseMove(e);
        linkProps.onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        handleMouseLeave();
        linkProps.onMouseLeave?.(e);
      }}
      className={combinedClassName}
      href={linkProps.href}
      target={linkProps.target}
      rel={linkProps.rel}
      aria-label={linkProps['aria-label']}
      onClick={linkProps.onClick}
    >
      {sheenOverlay}
      {children}
    </motion.a>
  );
}
