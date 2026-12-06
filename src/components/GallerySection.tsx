import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react';
import type { GalleryItem } from '../data/siteConfig';

interface GallerySectionProps {
  items: GalleryItem[];
  onAddPhotos: (newItems: GalleryItem[]) => void;
}

export function GallerySection({
  items,
  onAddPhotos,
}: GallerySectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight' && items.length > 0) {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft' && items.length > 0) {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length]);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const readAsDataUrl = (file: File): Promise<GalleryItem> =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
          resolve({
            id: `foto-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            src: String(reader.result),
            alt: `Trabalho real na Barbearia Lima — ${cleanName}`,
            caption: cleanName || 'Trabalho realizado na Barbearia Lima',
          });
        };
        reader.onerror = () => reject(new Error('Falha ao ler imagem'));
        reader.readAsDataURL(file);
      });

    try {
      const parsed = await Promise.all(files.map(readAsDataUrl));
      onAddPhotos(parsed);
      setUploadNotice(
        parsed.length === 1
          ? '1 fotografia adicionada à galeria.'
          : `${parsed.length} fotografias adicionadas à galeria.`,
      );
      setTimeout(() => setUploadNotice(null), 4000);
    } catch {
      setUploadNotice('Não foi possível carregar uma das imagens.');
    } finally {
      e.target.value = '';
    }
  };

  const triggerFilePicker = () => {
    fileInputRef.current?.click();
  };

  const placeholderSlots = [
    { index: '01', label: 'Espaço reservado para trabalho real' },
    { index: '02', label: 'Espaço reservado para trabalho real' },
    { index: '03', label: 'Espaço reservado para trabalho real' },
  ];

  const activePhoto = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section id="galeria" className="scroll-mt-16 border-b border-white/10 bg-[#050505]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">
              02. Portfólio
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] leading-tight font-semibold tracking-tight text-white uppercase">
              Galeria de Cortes
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
              Espaço dedicado exclusivamente às fotografias reais dos trabalhos realizados na Barbearia Lima.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Selecionar fotografias para a galeria"
            />
            <button
              type="button"
              onClick={triggerFilePicker}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/25 bg-[#0f0f0f] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#050505]"
            >
              <ImagePlus className="h-4 w-4" aria-hidden="true" />
              <span>Adicionar fotos</span>
            </button>
          </div>
        </div>

        {uploadNotice && (
          <div
            role="status"
            className="mt-6 border border-white/20 bg-[#121212] px-4 py-3 text-sm text-neutral-200"
          >
            {uploadNotice}
          </div>
        )}

        {/* Real Photos Grid OR Honest Replaceable Slots */}
        {items.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {items.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col border border-white/15 bg-[#0c0c0c]"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#101010] text-left focus-visible:outline-2"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
                  <span className="truncate text-sm font-medium text-white">
                    {item.caption}
                  </span>
                  <span className="font-mono text-xs text-neutral-500 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
            {placeholderSlots.map((slot) => (
              <button
                key={slot.index}
                type="button"
                onClick={triggerFilePicker}
                className="group flex aspect-[3/4] w-full flex-col justify-between border border-dashed border-white/20 bg-[#0b0b0b] p-6 text-left transition-colors duration-200 hover:border-white/50 hover:bg-[#111111]"
              >
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span className="font-mono tabular-nums">{slot.index}</span>
                  <span>Substituível</span>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 text-center">
                  <div className="flex h-12 w-12 items-center justify-center border border-white/15 bg-[#141414] text-neutral-400 transition-colors duration-200 group-hover:border-white group-hover:text-white">
                    <ImagePlus className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-neutral-200">
                    {slot.label}
                  </p>
                  <span className="text-xs text-neutral-500">
                    Clique para enviar ou substitua em código
                  </span>
                </div>

                <div className="border-t border-white/10 pt-3 text-xs text-neutral-500">
                  Barbearia Lima · Fotografia real
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização da fotografia"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Fechar visualização"
            className="absolute top-4 right-4 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/20 bg-[#0c0c0c] text-white transition-colors hover:border-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex - 1 + items.length) % items.length);
                }}
                aria-label="Fotografia anterior"
                className="absolute left-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/20 bg-[#0c0c0c] text-white transition-colors hover:border-white sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % items.length);
                }}
                aria-label="Próxima fotografia"
                className="absolute right-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/20 bg-[#0c0c0c] text-white transition-colors hover:border-white sm:right-6"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="flex max-h-[88vh] max-w-4xl flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[76vh] w-auto border border-white/15 object-contain"
            />
            <div className="flex w-full items-center justify-between gap-4 text-sm text-neutral-300">
              <span>{activePhoto.caption}</span>
              <span className="font-mono text-xs text-neutral-500 tabular-nums">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
