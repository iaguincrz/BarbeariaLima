import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';
import {
  BRAND_INFO,
  buildMapsEmbedUrl,
  buildMapsSearchUrl,
  buildWhatsAppLink,
  type LocationInfo,
} from '../data/siteConfig';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { CameraDepthSection } from './CameraDepthSection';
import { MagneticButton } from './MagneticButton';

interface LocationSectionProps {
  location: LocationInfo;
}

export function LocationSection({ location }: LocationSectionProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion, canUseHeavyParallax } = useMotionCapabilities();

  const { scrollYProgress } = useScroll({
    target: mapContainerRef,
    offset: ['start end', 'end start'],
  });

  const mapParallaxY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  const mapsUrl = buildMapsSearchUrl(location);
  const embedUrl = buildMapsEmbedUrl(location);

  const hasAddressText = Boolean(
    location.streetAddress.trim() ||
      location.neighborhood.trim() ||
      location.cityState.trim(),
  );

  const formattedAddress = [
    location.streetAddress.trim(),
    location.neighborhood.trim(),
    location.cityState.trim(),
  ]
    .filter(Boolean)
    .join(' · ');

  const locationWhatsAppUrl = buildWhatsAppLink(
    'E aí, vim pelo Instagram! Pode me enviar a localização da Barbearia Lima?',
  );

  return (
    <CameraDepthSection id="localizacao" className="border-b border-white/10 bg-[#050505]/25">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Address & CTA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">
                04. Endereço
              </p>
              <div className="mt-3 overflow-hidden">
                <motion.h2
                  initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                  whileInView={{ y: '0%', opacity: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(2rem,3.5vw,3rem)] leading-tight font-semibold tracking-tight text-white uppercase"
                >
                  Localização
                </motion.h2>
              </div>

              <div className="mt-8 space-y-6 border-t border-white/10 pt-6">
                <div>
                  <span className="block text-xs font-medium tracking-wider text-neutral-500 uppercase">
                    Endereço
                  </span>
                  <p className="mt-2 text-base leading-relaxed text-neutral-200">
                    {hasAddressText
                      ? formattedAddress
                      : 'Endereço completo preparado para inserção oficial.'}
                  </p>
                  {location.reference.trim() && (
                    <p className="mt-1.5 font-mono text-xs text-neutral-400 tabular-nums">
                      {location.reference}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-medium tracking-wider text-neutral-500 uppercase">
                    Atendimento
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                    {location.hours.trim()
                      ? location.hours
                      : 'Horários definidos diretamente no agendamento pelo WhatsApp.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <MagneticButton
                href={mapsUrl ?? locationWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                sheen
                strength={0.2}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-white px-6 py-3 text-xs font-semibold tracking-wider text-[#050505] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-neutral-200"
              >
                <Navigation
                  className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span className="relative z-10">COMO CHEGAR</span>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right: Embedded Map Container with Parallax Depth */}
          <motion.div
            ref={mapContainerRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={
              prefersReducedMotion
                ? undefined
                : canUseHeavyParallax
                  ? { y: mapParallaxY }
                  : undefined
            }
            className="lg:col-span-7 will-change-transform"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/15 bg-[#0c0c0c] transition-colors duration-300 hover:border-white/35 lg:h-full lg:min-h-[380px]">
              {embedUrl ? (
                <iframe
                  title={`Mapa da ${BRAND_INFO.name}`}
                  src={embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#0a0a0a] p-8 text-center">
                  {/* Architectural Monochrome Grid Backdrop */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                      backgroundSize: '36px 36px',
                    }}
                  />
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center border border-white/20 bg-[#141414]">
                    <MapPin className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <div className="relative z-10 max-w-sm space-y-2">
                    <p className="font-display text-lg tracking-wide text-white uppercase">
                      Mapa preparado para o endereço oficial
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </CameraDepthSection>
  );
}
