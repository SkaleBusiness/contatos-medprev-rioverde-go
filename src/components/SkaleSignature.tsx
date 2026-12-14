import { useState } from 'react';
import { motion } from 'motion/react';

const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';
const SKALE_LOGO_SRC = '/assets/aistudio/logomarca_skale_ef9afbc7.png';

export function SkaleSignature() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <motion.footer
      aria-label="Assinatura institucional Skale Marketing"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
      className="mt-8 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
    >
      <a
        href={SKALE_INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Gestão de Tráfego Pago e Marketing por Skale Marketing — abrir Instagram oficial"
        className="liquid-glass-skale group flex min-h-[102px] w-full items-center justify-between gap-3 px-4.5 py-3 sm:min-h-[112px] sm:gap-4 sm:px-5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#B4F53C]"
      >
        {/* Top edge specular refraction line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
        />

        {/* Left Side: Institutional Text */}
        <div className="w-[44%] shrink-0 text-left">
          <p className="font-sans-body text-[12.5px] leading-[1.36] font-medium tracking-[0.005em] text-[#F2FFF5]/92 sm:text-[13.5px]">
            Gestão de Tráfego Pago e Marketing por
          </p>
        </div>

        {/* Center: Fine 1px Vertical Hairline Divider */}
        <span
          aria-hidden="true"
          className="h-13 w-px shrink-0 bg-gradient-to-b from-transparent via-white/30 to-transparent sm:h-14"
        />

        {/* Right Side: Official Skale Marketing Logo (~45%+ internal width) */}
        <div className="flex w-[48%] shrink-0 items-center justify-center transition-transform duration-200 ease-out group-hover:scale-[1.02]">
          {!logoFailed ? (
            <img
              src={SKALE_LOGO_SRC}
              alt="Skale Marketing"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              onError={() => setLogoFailed(true)}
              className="h-auto max-h-[86px] w-full object-contain select-none drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)] sm:max-h-[94px]"
            />
          ) : (
            <span className="font-display text-base font-bold tracking-tight text-white">
              SKALE
            </span>
          )}
        </div>
      </a>
    </motion.footer>
  );
}
