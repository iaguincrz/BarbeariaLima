import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink, type ServiceItem } from '../data/siteConfig';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { CameraDepthSection } from './CameraDepthSection';
import { MagneticButton } from './MagneticButton';

interface ServicesSectionProps {
  services: ServiceItem[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const { prefersReducedMotion } = useMotionCapabilities();

  return (
    <CameraDepthSection id="servicos" className="border-b border-white/10 bg-[#0a0a0a]/35">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-white/10 pb-8"
        >
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">
            03. Catálogo
          </p>
          <div className="mt-3 overflow-hidden">
            <motion.h2
              initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2rem,3.5vw,3rem)] leading-tight font-semibold tracking-tight text-white uppercase"
            >
              Serviços
            </motion.h2>
          </div>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            Atendimento personalizado com foco em acabamento e precisão. Valores sob consulta pelo WhatsApp.
          </p>
        </motion.div>

        {/* Clean Numbered Services List (Hairline dividers, tabular prices, subtle hover depth) */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {services.map((service, idx) => {
            const formattedIndex = String(idx + 1).padStart(2, '0');
            const displayPrice = service.price.trim() || 'Sob consulta';
            const serviceWhatsAppUrl = buildWhatsAppLink(
              `E aí, vim pelo Instagram! Gostaria de agendar o serviço: ${service.name}.`,
            );

            return (
              <motion.div
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.035, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between gap-4 py-6 transition-colors duration-200 hover:bg-white/[0.015] sm:flex-row sm:items-center sm:gap-8 sm:px-2 sm:py-7"
              >
                <div className="flex items-baseline gap-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 sm:gap-6">
                  <span className="font-mono text-xs text-neutral-500 tabular-nums transition-colors duration-200 group-hover:text-neutral-300 sm:text-sm">
                    {formattedIndex}.
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-wide text-white uppercase sm:text-2xl">
                      {service.name}
                    </h3>
                    {service.description && (
                      <p className="mt-1 text-sm text-neutral-400">
                        {service.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 pl-8 sm:justify-end sm:pl-0">
                  <span className="font-mono text-sm font-medium text-neutral-200 tabular-nums sm:text-base">
                    {displayPrice}
                  </span>

                  <MagneticButton
                    href={serviceWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    strength={0.16}
                    aria-label={`Consultar ou agendar ${service.name} pelo WhatsApp`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-white/20 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#050505]"
                  >
                    <span>Agendar</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </MagneticButton>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </CameraDepthSection>
  );
}
