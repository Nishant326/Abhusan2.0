import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "../data/aurelle";
import {
  GoldHairline,
  LUXURY_EASE,
  SectionEyebrow,
  SplitLineReveal,
} from "./ui/LuxuryPrimitives";

interface CollectionsSectionProps {
  onExploreCategory: (category: string) => void;
}

export function CollectionsSection({ onExploreCategory }: CollectionsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gentle editorial horizontal drift on background watermark
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  // Differential vertical parallax across the 3 staggered columns
  const colY0 = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const colY1 = useTransform(scrollYProgress, [0, 1], [-18, 34]);
  const colY2 = useTransform(scrollYProgress, [0, 1], [36, -22]);
  const colParallax = [colY0, colY1, colY2];

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8F5EF] py-28 sm:py-36 lg:py-44"
    >
      {/* Animated architectural watermark typography */}
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[14vw] font-light italic tracking-[0.04em] text-[#D6B77A]/[0.08] will-change-transform"
      >
        Collections
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Section Header */}
        <div className="mb-20 flex flex-col justify-between gap-10 lg:mb-28 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <SectionEyebrow className="mb-6">Discover Collections</SectionEyebrow>
            <h2 className="font-serif text-[clamp(2.7rem,5.4vw,4.8rem)] font-light leading-[1.03] tracking-[-0.01em] text-[#30251F]">
              <SplitLineReveal
                lines={[
                  <span key="c1">Three Expressions</span>,
                  <span key="c2" className="italic text-[#8C6D34]">
                    of Quiet Radiance
                  </span>,
                ]}
              />
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
            className="max-w-sm"
          >
            <GoldHairline className="mb-5 w-16" />
            <p className="font-sans text-[14px] font-light leading-relaxed text-[#30251F]/72">
              Each chapter begins with draped silk sketches and ethically traced diamonds,
              shaped into timeless silhouettes that rest against the skin like light.
            </p>
          </motion.div>
        </div>

        {/* Staggered Editorial Compositions with Scroll-Linked Differential Parallax */}
        <div className="grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-8 lg:gap-12">
          {COLLECTIONS.map((col, idx) => {
            const filterMap: Record<string, string> = {
              "eternal-rings": "Rings",
              "celestial-necklaces": "Necklaces",
              "signature-earrings": "Earrings",
            };

            return (
              <motion.article
                key={col.id}
                style={{ y: colParallax[idx] }}
                initial={{ opacity: 0, y: 42 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.0, delay: idx * 0.12, ease: LUXURY_EASE }}
                className={`group flex flex-col will-change-transform ${col.accentOffset}`}
              >
                {/* Masked Image Frame with Candlelight Sheen */}
                <button
                  type="button"
                  onClick={() => onExploreCategory(filterMap[col.id] || "All")}
                  className="gold-sheen relative block w-full overflow-hidden bg-[#EFE9DC] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B77A]"
                  aria-label={`Explore ${col.title}`}
                >
                  <motion.div
                    initial={{ clipPath: "inset(16% 0% 0% 0%)", opacity: 0.7 }}
                    whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 1.15,
                      delay: idx * 0.14,
                      ease: LUXURY_EASE,
                    }}
                    className="relative aspect-[3/4] w-full overflow-hidden"
                  >
                    <img
                      src={col.image}
                      alt={col.alt}
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-107"
                      loading="lazy"
                    />

                    {/* Soft editorial hover tint */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1D1511]/48 via-transparent to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-82"
                    />

                    {/* Fine inset gold frame on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 border border-[#E8D5A7]/0 transition-all duration-700 group-hover:inset-5 group-hover:border-[#E8D5A7]/60"
                    />

                    {/* Floating Roman numeral & pieces badge */}
                    <div className="absolute top-5 right-5 left-5 flex items-center justify-between text-[#FFFFFF]">
                      <span className="font-display text-sm tracking-[0.28em] text-[#F3E4BF] transition-transform duration-500 group-hover:translate-x-1">
                        {col.roman}
                      </span>
                      <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#F8F5EF]/85 transition-transform duration-500 group-hover:-translate-x-1">
                        {col.piecesCount}
                      </span>
                    </div>

                    {/* Bottom reveal CTA on image */}
                    <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between text-[#FFFFFF]">
                      <span className="font-serif text-sm italic tracking-[0.06em] text-[#F3E4BF] transition-transform duration-500 group-hover:translate-x-1">
                        {col.subtitle}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D5A7]/50 bg-[#1D1511]/30 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-[#E8D5A7] group-hover:bg-[#D6B77A] group-hover:text-[#1D1511]">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.4} />
                      </span>
                    </div>
                  </motion.div>
                </button>

                {/* Minimal Editorial Caption */}
                <div className="mt-7 flex flex-col gap-2.5 border-t border-[#D6B77A]/35 pt-5 transition-colors duration-500 group-hover:border-[#9A7A3C]">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-3xl font-light text-[#30251F] transition-all duration-500 group-hover:translate-x-1 group-hover:text-[#8C6D34]">
                      {col.title}
                    </h3>
                  </div>
                  <p className="font-sans text-[13px] font-light leading-relaxed text-[#30251F]/68">
                    {col.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onExploreCategory(filterMap[col.id] || "All")}
                    className="editorial-link mt-2 w-fit text-[10px] font-medium uppercase tracking-[0.26em] text-[#9A7A3C] transition-colors hover:text-[#30251F]"
                  >
                    Discover Chapter
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
