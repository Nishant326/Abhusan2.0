import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HERO_FRAME_PATH } from "../data/aurelle";
import {
  GoldDustField,
  LUXURY_EASE,
  SectionEyebrow,
  SplitLineReveal,
} from "./ui/LuxuryPrimitives";

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#1D1511] md:items-center"
    >
      {/* Full-bleed campaign image from uploaded ZIP frame 180 */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <motion.div
          initial={{ scale: 1.12, opacity: 0.7 }}
          animate={ready ? { scale: 1, opacity: 1 } : { scale: 1.12, opacity: 0.7 }}
          transition={{ duration: 1.9, ease: LUXURY_EASE }}
          className="h-full w-full"
        >
          <img
            src={HERO_FRAME_PATH}
            alt="Abhusan Noor pear-cut diamond halo pendant necklace suspended over luminous champagne silk"
            className="animate-ken-burns h-full w-full object-cover object-[56%_48%]"
          />
        </motion.div>
      </motion.div>

      {/* Carefully balanced editorial scrims so the diamond necklace glows while serif typography reads effortlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1D1511]/80 via-[#30251F]/38 to-[#1D1511]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1511]/72 via-transparent to-[#1D1511]/28"
      />

      {/* Delicate floating gold stardust */}
      <GoldDustField />

      {/* Decorative framed hairline border accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 hidden border border-[#E8D5A7]/15 sm:inset-7 lg:block"
      />

      {/* Editorial Hero Content */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-36 sm:px-10 md:py-0 lg:px-14"
      >
        <div className="max-w-2xl">
          <SectionEyebrow light immediate={ready} className="mb-7">
            Abhusan — House of Fine Indian Jewellery
          </SectionEyebrow>

          <h1 className="font-serif text-[clamp(3.3rem,7.2vw,6.4rem)] font-light leading-[0.98] tracking-[-0.015em] text-[#FFFFFF]">
            {ready && (
              <SplitLineReveal
                immediate
                delay={0.18}
                stagger={0.13}
                lines={[
                  <span key="l1">Elegance,</span>,
                  <span key="l2" className="italic text-[#F3E4BF]">
                    Cast in Eternity.
                  </span>,
                ]}
              />
            )}
          </h1>

          {/* Animated decorative champagne hairline */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={ready ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={{ duration: 1.0, delay: 0.55, ease: LUXURY_EASE }}
            className="my-8 h-[1px] w-24 origin-left bg-gradient-to-r from-[#D6B77A] to-[#E8D5A7]/20"
          />

          <motion.p
            initial={{ y: 18, opacity: 0 }}
            animate={ready ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: LUXURY_EASE }}
            className="max-w-md font-sans text-[15px] font-light leading-relaxed tracking-[0.02em] text-[#F8F5EF]/88 sm:text-base"
          >
            Discover the beauty of timeless Indian karigari. BIS-hallmarked 18k champagne gold
            and certified pear-cut diamonds made to outlast the hour.
          </motion.p>

          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={ready ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 }}
            transition={{ duration: 0.9, delay: 0.82, ease: LUXURY_EASE }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <a
              href="#buy"
              className="group relative inline-flex items-center gap-3 overflow-hidden border border-[#E8D5A7]/65 bg-[#F8F5EF]/10 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.26em] text-[#FFFFFF] backdrop-blur-sm transition-all duration-500 hover:border-[#E8D5A7] hover:bg-[#D6B77A] hover:text-[#1D1511]"
            >
              <span className="relative z-10">Shop Collection</span>
              <ArrowRight
                className="relative z-10 h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </a>

            <a
              href="#unveiling"
              className="editorial-link text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8D5A7] transition-colors hover:text-[#FFFFFF]"
            >
              Watch the Reveal
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Right Subtle Campaign Stamp */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.0, delay: 1.1 }}
        className="pointer-events-none absolute right-6 bottom-8 z-10 hidden items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-[#F8F5EF]/70 sm:flex lg:right-14"
      >
        <span>Scroll to unveil</span>
        <span className="relative inline-flex h-12 w-[1px] overflow-hidden bg-[#F8F5EF]/20">
          <span className="animate-scroll-line absolute inset-0 bg-[#E8D5A7]" />
        </span>
      </motion.div>
    </section>
  );
}
