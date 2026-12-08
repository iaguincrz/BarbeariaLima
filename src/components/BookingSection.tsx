import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/siteConfig';

export function BookingSection() {
  return (
    <section id="agendamento" className="scroll-mt-16 border-b border-white/10 bg-[#080808]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-400 uppercase">
            05. Agendamento
          </p>

          <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] font-semibold tracking-tight text-white uppercase [text-wrap:balance]">
            Seu próximo corte começa aqui.
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-400 sm:text-base">
            Horários marcados diretamente pelo WhatsApp com atendimento personalizado.
          </p>

          <a
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-[58px] w-full items-center justify-center gap-3 bg-white px-8 py-4 text-sm font-semibold tracking-wider text-[#050505] uppercase transition-transform duration-200 hover:bg-neutral-200 active:scale-[0.99] sm:w-auto sm:min-w-[320px]"
          >
            <span>AGENDAR PELO WHATSAPP</span>
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </a>

          <p className="mt-4 font-mono text-xs text-neutral-500 tabular-nums">
            WhatsApp · {BRAND_INFO.whatsappDisplay}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
