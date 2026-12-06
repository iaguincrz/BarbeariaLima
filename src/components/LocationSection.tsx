import { MapPin, Navigation, Pencil } from 'lucide-react';
import {
  BRAND_INFO,
  buildMapsEmbedUrl,
  buildMapsSearchUrl,
  buildWhatsAppLink,
  type LocationInfo,
} from '../data/siteConfig';

interface LocationSectionProps {
  location: LocationInfo;
  onOpenLocationEditor: () => void;
}

export function LocationSection({
  location,
  onOpenLocationEditor,
}: LocationSectionProps) {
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
    <section id="localizacao" className="scroll-mt-16 border-b border-white/10 bg-[#050505]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Address & CTA */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">
                04. Endereço
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] leading-tight font-semibold tracking-tight text-white uppercase">
                Localização
              </h2>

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
              {mapsUrl ? (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-white px-6 py-3 text-xs font-semibold tracking-wider text-[#050505] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-neutral-200"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>COMO CHEGAR</span>
                </a>
              ) : (
                <a
                  href={locationWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-white px-6 py-3 text-xs font-semibold tracking-wider text-[#050505] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-neutral-200"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>COMO CHEGAR</span>
                </a>
              )}

              <button
                type="button"
                onClick={onOpenLocationEditor}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/20 px-5 py-3 text-xs font-semibold tracking-wider text-neutral-200 uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:text-white"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{hasAddressText ? 'Editar endereço' : 'Inserir endereço'}</span>
              </button>
            </div>
          </div>

          {/* Right: Embedded Map Container */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/15 bg-[#0c0c0c] lg:h-full lg:min-h-[380px]">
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
                    <p className="text-sm text-neutral-400">
                      Adicione o endereço em configuração para ativar o mapa incorporado e a rota direta no Google Maps.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenLocationEditor}
                    className="relative z-10 mt-2 inline-flex min-h-[44px] items-center justify-center border border-white/25 bg-[#141414] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
                  >
                    Configurar localização
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
