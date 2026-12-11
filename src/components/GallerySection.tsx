import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react';
import type { GalleryItem } from '../data/siteConfig';
import { useMotionCapabilities } from '../hooks/useMotionCapabilities';
import { CameraDepthSection } from './CameraDepthSection';
import { MagneticButton } from './MagneticButton';

interface GallerySectionProps {
  items: GalleryItem[];
  onAddPhotos: (newItems: GalleryItem[]) => void;
}

export function GallerySection({ items, onAddPhotos }: GallerySectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const trackWrapperRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const { prefersReducedMotion, canUseHeavyParallax } = useMotionCapabilities();

  const { scrollYProgress } = useScroll({
    target: trackWrapperRef,
    offset: ['start end', 'end start'],
  });

  // Subtle horizontal camera drift on scroll layered over the continuous marquee
  const trackShiftX = useTransform(scrollYProgress, [0, 1], ['18px', '-18px']);
  const trackTiltX = useTransform(scrollYProgress, [0, 0.5, 1], [3, 0, -2]);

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

  // Ensure each half of the marquee exceeds any desktop viewport width
  const repeatCount = items.length > 0 ? Math.max(2, Math.ceil(6 / items.length)) : 0;
  const halfTrack = Array.from({ length: repeatCount }, () => items).flat();
  const marqueeTrack = [...halfTrack, ...halfTrack];

  const activePhoto = activeIndex !== null ? items[activeIndex] : null;

  return (
    <CameraDepthSection id="galeria" className="overflow-hidden border-b border-white/10 bg-[#050505]/25">
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20 lg:pt-24">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">
              02. Portfólio
            </p>
            <div className="mt-3 overflow-hidden">
              <motion.h2
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2rem,3.5vw,3rem)] leading-tight font-semibold tracking-tight text-white uppercase"
              >
                Galeria de Cortes
              </motion.h2>
            </div>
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
            <MagneticButton
              as="button"
              type="button"
              onClick={triggerFilePicker}
              strength={0.18}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/25 bg-[#0f0f0f] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#050505]"
            >
              <ImagePlus className="h-4 w-4" aria-hidden="true" />
              <span>Adicionar fotos</span>
            </MagneticButton>
          </div>
        </motion.div>

        {uploadNotice && (
          <div
            role="status"
            className="mt-6 border border-white/20 bg-[#121212] px-4 py-3 text-sm text-neutral-200"
          >
            {uploadNotice}
          </div>
        )}
      </div>

      {/* Continuous Infinite Marquee Carousel with CSS 3D Depth & Zoom Hover */}
      {items.length > 0 ? (
        <div ref={trackWrapperRef} className="relative mt-10 pb-16 [perspective:1400px] sm:pb-20 lg:pb-24">
          {/* Subtle edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-8 bg-gradient-to-r from-[#050505] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-8 bg-gradient-to-l from-[#050505] to-transparent sm:w-20"
          />

          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : canUseHeavyParallax
                  ? { x: trackShiftX, rotateX: trackTiltX, transformStyle: 'preserve-3d' }
                  : undefined
            }
            className="w-full overflow-hidden py-2"
          >
            <div className="animate-gallery-marquee">
              {marqueeTrack.map((item, idx) => {
                const originalIndex = idx % items.length;
                return (
                  <article
                    key={`${item.id}-${idx}`}
                    className="group relative mr-4 flex w-[240px] shrink-0 flex-col border border-white/15 bg-[#0c0c0c] transition-[border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-white/45 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.9)] sm:mr-5 sm:w-[280px] lg:w-[300px]"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(originalIndex)}
                      className="relative aspect-[3/4] w-full overflow-hidden bg-[#101010] text-left focus-visible:outline-2"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={900}
                        height={1184}
                        loading="eager"
                        decoding="async"
                        fetchPriority={idx < items.length ? 'high' : 'low'}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </button>

                    <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 transition-colors duration-300 group-hover:border-white/25">
                      <span className="truncate text-sm font-medium text-white transition-transform duration-300 group-hover:translate-x-0.5">
                        {item.caption}
                      </span>
                      <span className="font-mono text-xs text-neutral-500 tabular-nums shrink-0 transition-colors duration-300 group-hover:text-neutral-300">
                        {String(originalIndex + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20 lg:pb-24">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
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
        </div>
      )}

      {/* Fullscreen Lightbox with Cinematic 3D Reveal */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Visualização da fotografia"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-8"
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

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CameraDepthSection>
  );
}
