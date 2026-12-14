import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const WHATSAPP_URL =
  'https://wa.me/556492409660?text=ol%C3%A1%2C%20vim%20pelo%20Instagram%20e%20quero%20falar%20com%20o%20atendimento%20da%20Medprev.';

export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Medprev+Shopping+Rio+Verde+GO';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7 fill-current text-white drop-shadow-[0_2px_8px_rgba(180,245,60,0.45)]"
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.719-.172 1.422z" />
    </svg>
  );
}

function FuturisticLocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6 text-[#D9FFDF] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105"
      aria-hidden="true"
    >
      <path
        d="M12 2.75C7.996 2.75 4.75 5.996 4.75 10c0 5.063 5.565 9.895 6.81 10.918a.7.7 0 0 0 .88 0C13.685 19.895 19.25 15.063 19.25 10c0-4.004-3.246-7.25-7.25-7.25Z"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="rgba(66, 214, 107, 0.16)"
      />
      <circle
        cx="12"
        cy="10"
        r="2.65"
        stroke="#B4F53C"
        strokeWidth="1.75"
        fill="rgba(180, 245, 60, 0.25)"
      />
    </svg>
  );
}

export function ActionButtons() {
  return (
    <section
      aria-label="Atendimento e localização Medprev Rio Verde"
      className="mt-7 flex flex-col gap-3.5"
    >
      {/* 1. Primary Conversion CTA — WhatsApp */}
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
        className="liquid-glass-primary group flex min-h-[78px] w-full items-center gap-3.5 px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#B4F53C]"
      >
        {/* Specular top highlight overlay */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />

        {/* Icon Glass Well */}
        <span className="relative flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[18px] border border-[#B4F53C]/50 bg-gradient-to-br from-[#42D66B]/45 via-[#16AB52]/40 to-[#005C32]/65 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_8px_20px_-6px_rgba(6,45,28,0.6)]">
          <WhatsAppIcon />
        </span>

        {/* Centered Vertical Text Block */}
        <span className="min-w-0 flex-1">
          <span className="font-display block text-[17.5px] leading-tight font-bold tracking-[-0.01em] text-white sm:text-[18.5px]">
            Fale com a Medprev
          </span>
          <span className="font-sans-body mt-1 block text-[13.5px] leading-snug font-medium text-[#F2FFF5]/92 sm:text-[14px]">
            Agende suas consultas e exames.
          </span>
        </span>

        {/* Right Directional Affordance */}
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:border-[#B4F53C]/55 group-hover:bg-[#B4F53C]/20">
          <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.2} />
        </span>
      </motion.a>

      {/* 2. Secondary Action — Google Maps Location */}
      <motion.a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
        className="liquid-glass-deep group flex min-h-[74px] w-full items-center gap-3.5 px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#B4F53C]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#D9FFDF]/40 to-transparent"
        />

        <span className="relative flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[17px] border border-[#D9FFDF]/25 bg-gradient-to-br from-[#16AB52]/25 to-[#062D1C]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-colors duration-200 group-hover:border-[#B4F53C]/45">
          <FuturisticLocationIcon />
        </span>

        <span className="min-w-0 flex-1">
          <span className="font-display block text-[16.5px] leading-tight font-bold tracking-[-0.01em] text-white sm:text-[17.5px]">
            Nossa localização
          </span>
          <span className="font-sans-body mt-1 block text-[13.5px] leading-snug font-medium text-[#D9FFDF]/85 sm:text-[14px]">
            Estamos no Shopping Rio Verde.
          </span>
        </span>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/[0.06] text-[#D9FFDF] transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:border-[#B4F53C]/45 group-hover:text-white">
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </span>
      </motion.a>
    </section>
  );
}
