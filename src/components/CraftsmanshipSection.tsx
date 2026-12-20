import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CRAFT_PILLARS } from "../data/aurelle";
import {
  GoldDustField,
  GoldHairline,
  LUXURY_EASE,
  SectionEyebrow,
  SplitLineReveal,
} from "./ui/LuxuryPrimitives";

export function CraftsmanshipSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activePillar, setActivePillar] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const primaryY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1D1511] py-28 text-[#F8F5EF] sm:py-36 lg:py-44"
    >
      {/* Subtle warm radial atelier light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 h-[560px] w-[560px] rounded-full opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(circle, #D6B77A 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[480px] w-[480px] rounded-full opacity-25 blur-[120px]"
        style={{ background: "radial-gradient(circle, #542B38 0%, transparent 70%)" }}
      />

      <GoldDustField className="opacity-50" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-14">
          {/* Left: Overlapping Parallax Craftsmanship Photography */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:mx-0 lg:max-w-none">
              {/* Slow meditative sacred-geometry diamond ornament behind the atelier photo */}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 240"
                fill="none"
                className="animate-slow-spin pointer-events-none absolute -top-12 -left-12 h-48 w-48 opacity-20"
              >
                <rect
                  x="38"
                  y="38"
                  width="164"
                  height="164"
                  stroke="#D6B77A"
                  strokeWidth="0.7"
                />
                <rect
                  x="38"
                  y="38"
                  width="164"
                  height="164"
                  transform="rotate(45 120 120)"
                  stroke="#E8D5A7"
                  strokeWidth="0.7"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="96"
                  stroke="#D6B77A"
                  strokeWidth="0.5"
                  strokeDasharray="3 6"
                />
              </svg>

              {/* Primary Atelier Bench Image */}
              <motion.div
                style={{ y: primaryY }}
                className="gold-sheen relative z-10 w-[88%] overflow-hidden border border-[#D6B77A]/25 bg-[#30251F] shadow-2xl sm:w-[82%]"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/craft-atelier.jpg"
                    alt="Master Abhusan karigar using brass tweezers to set a pear-cut diamond"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </motion.div>

              {/* Secondary Overlapping Gold Macro Image */}
              <motion.div
                style={{ y: secondaryY }}
                className="relative z-20 -mt-36 ml-auto w-[56%] overflow-hidden border border-[#E8D5A7]/40 bg-[#1D1511] shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:-mt-48 sm:w-[48%]"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/craft-goldsmith.jpg"
                    alt="Macro detail of hand-engraved 18k champagne gold filigree with micro-pavé diamonds"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="border-t border-[#D6B77A]/25 bg-[#1D1511]/95 px-4 py-3 text-center">
                  <span className="font-display text-[10px] tracking-[0.26em] text-[#E8D5A7]">
                    40× Micro-Pavé
                  </span>
                </div>
              </motion.div>

              {/* Delicate Atelier Coordinate Stamp */}
              <div className="pointer-events-none absolute top-6 -right-2 hidden -rotate-90 origin-right text-[10px] uppercase tracking-[0.3em] text-[#E8D5A7]/50 sm:block">
                Atelier Johari Bazaar, Jaipur · Est. 1954
              </div>
            </div>
          </div>

          {/* Right: Editorial Storytelling & Interactive Craft Pillars */}
          <div className="lg:col-span-6 lg:pl-6">
            <SectionEyebrow light className="mb-6">
              Karigari & Heritage
            </SectionEyebrow>

            <h2 className="font-serif text-[clamp(2.5rem,4.6vw,4.2rem)] font-light leading-[1.05] text-[#FFFFFF]">
              <SplitLineReveal
                lines={[
                  <span key="cr1">Beauty Begins</span>,
                  <span key="cr2" className="italic text-[#F3E4BF]">
                    With Every Detail.
                  </span>,
                ]}
              />
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
              className="mt-7 max-w-xl font-sans text-[15px] font-light leading-relaxed text-[#F8F5EF]/76"
            >
              Behind every luminous curve lies dozens of silent hours—refining BIS-hallmarked
              champagne gold, hand-matching diamonds under natural Jaipur daylight, and carving
              prongs fine enough to let pure brilliance breathe.
            </motion.p>

            <GoldHairline
              color="bg-[#D6B77A]/35"
              className="my-10 w-full"
              delay={0.2}
            />

            {/* Interactive Craftsmanship Pillars */}
            <div className="flex flex-col divide-y divide-[#D6B77A]/18">
              {CRAFT_PILLARS.map((pillar, idx) => {
                const isOpen = activePillar === idx;
                return (
                  <button
                    key={pillar.number}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    className="group relative w-full py-5 pl-4 text-left transition-colors"
                  >
                    {isOpen && (
                      <motion.span
                        layoutId="craft-active-bar"
                        transition={{ duration: 0.45, ease: LUXURY_EASE }}
                        className="absolute top-4 bottom-4 left-0 w-[2px] bg-gradient-to-b from-[#E8D5A7] via-[#D6B77A] to-[#B5914B]"
                      />
                    )}
                    <div className="flex items-baseline justify-between gap-6">
                      <div className="flex items-baseline gap-5">
                        <span className="font-display text-xs tracking-[0.22em] text-[#D6B77A]">
                          {pillar.number}
                        </span>
                        <h3
                          className={`font-serif text-2xl font-light transition-colors duration-300 sm:text-[28px] ${
                            isOpen
                              ? "text-[#F3E4BF]"
                              : "text-[#F8F5EF]/80 group-hover:text-[#F3E4BF]"
                          }`}
                        >
                          {pillar.title}
                        </h3>
                      </div>

                      <div className="text-right">
                        <span className="font-serif text-xl text-[#E8D5A7]">
                          {pillar.metric}
                        </span>
                      </div>
                    </div>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 pl-9 sm:pl-11">
                        <p className="font-serif text-lg italic text-[#E8D5A7]/90">
                          {pillar.lead}
                        </p>
                        <p className="mt-2 max-w-lg font-sans text-[13px] font-light leading-relaxed text-[#F8F5EF]/70">
                          {pillar.detail}
                        </p>
                        <span className="mt-3 inline-block text-[10px] uppercase tracking-[0.26em] text-[#D6B77A]/80">
                          {pillar.metricLabel}
                        </span>
                      </div>
                    </motion.div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
