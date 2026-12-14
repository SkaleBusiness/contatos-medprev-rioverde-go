import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const HERO_PHOTO_SRC =
  '/assets/aistudio/Recepc_a_o_Med_Prev_Verde_e_Moderna_3b9c8390.png';
const MEDPREV_LOGO_SRC = '/assets/aistudio/Medprev-1_36aaa427.webp';

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [photoFailed, setPhotoFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax strictly on the inner image layer so the outer mask edge never shifts
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <header ref={heroRef} className="relative w-full">
      {/* Full-width Hero Reception Photograph with double-axis seamless CSS mask */}
      <div className="hero-desktop-feather relative mx-auto w-full max-w-[540px]">
        <div className="hero-photo-mask h-[38svh] min-h-[268px] max-h-[376px] w-full">
          {!photoFailed ? (
            <motion.div
              style={{ y: imageParallaxY }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              <img
                src={HERO_PHOTO_SRC}
                alt="Recepção moderna da Medprev Rio Verde no Shopping Rio Verde"
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                onError={() => setPhotoFailed(true)}
                className="animate-hero-zoom block h-full w-full object-cover object-[center_20%]"
              />
            </motion.div>
          ) : (
            <div
              className="h-full w-full"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, rgba(66, 214, 107, 0.36) 0%, rgba(0, 92, 50, 0.25) 60%, transparent 100%)',
              }}
            />
          )}
        </div>
      </div>

      {/* Institutional Logo & Brand Identification overlapping the transparent fade zone */}
      <div className="relative z-10 -mt-16 px-5 text-center sm:-mt-20">
        {/* Soft volumetric green halo behind official white logo */}
        <div className="relative mx-auto flex w-fit items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-5 rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(66, 214, 107, 0.36) 0%, rgba(180, 245, 60, 0.14) 48%, transparent 74%)',
            }}
          />
          <motion.img
            src={MEDPREV_LOGO_SRC}
            alt="Logomarca oficial da Medprev"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-auto w-[186px] max-w-[58vw] select-none drop-shadow-[0_10px_28px_rgba(3,24,14,0.65)] sm:w-[208px]"
          />
        </div>

        {/* Institutional Copy Sequence */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 flex flex-col items-center"
        >
          <p className="font-sans-body text-[12px] font-semibold tracking-[0.22em] text-[#D9FFDF] uppercase">
            RIO VERDE – GO
          </p>

          <h1
            className="font-display mt-2 max-w-[340px] text-[27px] leading-[1.16] font-bold tracking-[-0.02em] text-white sm:max-w-[380px] sm:text-[31px]"
            style={{ textWrap: 'balance' }}
          >
            Sua saúde ao seu alcance.
          </h1>

          <p className="font-sans-body mt-2.5 max-w-[330px] text-[15px] leading-[1.5] font-medium text-[#F2FFF5]/90 sm:max-w-[360px] sm:text-[15.5px]">
            Consultas e exames com preços acessíveis, sem mensalidade.
          </p>

          <p className="font-sans-body mt-2 text-[13.5px] font-medium tracking-[0.02em] text-[#B4F53C]/95">
            Shopping Rio Verde
          </p>
        </motion.div>
      </div>
    </header>
  );
}
