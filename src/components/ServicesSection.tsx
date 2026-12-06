import { ArrowUpRight, Pencil } from 'lucide-react';
import { buildWhatsAppLink, type ServiceItem } from '../data/siteConfig';

interface ServicesSectionProps {
  services: ServiceItem[];
  onOpenEditor: () => void;
}

export function ServicesSection({ services, onOpenEditor }: ServicesSectionProps) {
  return (
    <section id="servicos" className="scroll-mt-16 border-b border-white/10 bg-[#080808]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">
              03. Catálogo
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] leading-tight font-semibold tracking-tight text-white uppercase">
              Serviços
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
              Atendimento personalizado com foco em acabamento e precisão. Valores editáveis ou sob consulta pelo WhatsApp.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/20 bg-transparent px-4 py-2.5 text-xs font-semibold tracking-wider text-neutral-200 uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:text-white"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Editar serviços</span>
          </button>
        </div>

        {/* Clean Numbered Services List (Hairline dividers, tabular prices) */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {services.map((service, idx) => {
            const formattedIndex = String(idx + 1).padStart(2, '0');
            const displayPrice = service.price.trim() || 'Sob consulta';
            const serviceWhatsAppUrl = buildWhatsAppLink(
              `E aí, vim pelo Instagram! Gostaria de agendar o serviço: ${service.name}.`,
            );

            return (
              <div
                key={service.id}
                className="group flex flex-col justify-between gap-4 py-6 transition-colors duration-200 sm:flex-row sm:items-center sm:gap-8 sm:py-7"
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-xs text-neutral-500 tabular-nums sm:text-sm">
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

                  <a
                    href={serviceWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Consultar ou agendar ${service.name} pelo WhatsApp`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-white/20 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#050505]"
                  >
                    <span>Agendar</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
