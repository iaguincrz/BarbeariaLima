import { BRAND_INFO } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenEditor: () => void;
}

export function Footer({ onOpenEditor }: FooterProps) {
  return (
    <footer className="bg-[#050505]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
          <div>
            <BrandLogo
              className="h-14 w-auto object-contain sm:h-16"
              fallbackClassName="font-display text-2xl font-semibold tracking-wider text-white uppercase"
            />
            <p className="mt-3 text-sm text-neutral-400">
              {BRAND_INFO.slogan}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-neutral-300">
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-8"
            >
              Instagram
            </a>
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-200 hover:text-white hover:underline hover:underline-offset-8"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>
            {BRAND_INFO.name} · {BRAND_INFO.instagramHandle}
          </p>

          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex min-h-[40px] items-center text-neutral-400 underline underline-offset-4 transition-colors duration-200 hover:text-white"
          >
            Personalizar serviços e endereço
          </button>
        </div>
      </div>
    </footer>
  );
}
