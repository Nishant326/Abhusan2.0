import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  GoldDustField,
  GoldHairline,
  LUXURY_EASE,
  SectionEyebrow,
  SplitLineReveal,
} from "./ui/LuxuryPrimitives";

interface EmotionalCampaignProps {
  onBookAppointment: () => void;
}

export function EmotionalCampaign({ onBookAppointment }: EmotionalCampaignProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);

  return (
    <section
      id="campaign"
      ref={sectionRef}
      className="relative flex min-h-[82vh] w-full items-center overflow-hidden bg-[#26141A] sm:min-h-[90vh]"
    >
      {/* Full-bleed campaign photograph with subtle scroll parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <img
          src="/images/campaign-forever.jpg"
          alt="Serene woman in draped ivory silk gown wearing Abhusan diamond necklace and drop earrings against deep burgundy velvet"
          className="h-full w-full object-cover object-[72%_25%]"
          loading="lazy"
        />
      </motion.div>

      {/* Atmospheric gradient scrim ensuring pristine editorial legibility on the left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1D1511]/92 via-[#2B171D]/62 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1511]/60 via-transparent to-[#1D1511]/35"
      />

      <GoldDustField className="opacity-65" />

      {/* Animated Editorial Frame Hairline */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1.25, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-6 hidden border border-[#E8D5A7]/20 sm:block lg:inset-10"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-28 sm:px-10 lg:px-14">
        <div className="max-w-xl">
          <SectionEyebrow light className="mb-7">
            Festive Campaign · Heritage Collection
          </SectionEyebrow>

          <h2 className="font-serif text-[clamp(3rem,6.2vw,5.4rem)] font-light leading-[1.01] text-[#FFFFFF]">
            <SplitLineReveal
              lines={[
                <span key="em1">Some Moments</span>,
                <span key="em2" className="italic text-[#F3E4BF]">
                  Become Forever.
                </span>,
              ]}
            />
          </h2>

          <GoldHairline
            color="bg-[#D6B77A]/65"
            className="my-9 w-24"
            delay={0.25}
          />

          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, delay: 0.3, ease: LUXURY_EASE }}
            className="font-serif text-xl font-light italic leading-relaxed text-[#F8F5EF]/88 sm:text-2xl"
          >
            “True luxury is never loud. It lingers in the quiet glint of gold across
            silk, in the memory held between two generations.”
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.45, ease: LUXURY_EASE }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={onBookAppointment}
              className="group inline-flex items-center gap-3 border border-[#E8D5A7]/60 bg-[#542B38]/40 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.26em] text-[#FFFFFF] backdrop-blur-sm transition-all duration-500 hover:border-[#E8D5A7] hover:bg-[#E8D5A7] hover:text-[#1D1511]"
            >
              <span>Private Consultation</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>

            <span className="text-[10px] uppercase tracking-[0.28em] text-[#E8D5A7]/75">
              Jaipur · Mumbai · New Delhi
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
