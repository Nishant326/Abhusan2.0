import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Gift } from "lucide-react";
import { GIFTING_CATEGORIES } from "../data/aurelle";
import {
  GoldHairline,
  LUXURY_EASE,
  SectionEyebrow,
  SplitLineReveal,
} from "./ui/LuxuryPrimitives";

interface GiftingSectionProps {
  onOpenGiftInquiry: () => void;
}

export function GiftingSection({ onOpenGiftInquiry }: GiftingSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedId, setSelectedId] = useState(GIFTING_CATEGORIES[2].id);
  const activeCategory =
    GIFTING_CATEGORIES.find((c) => c.id === selectedId) || GIFTING_CATEGORIES[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  // Preload all gifting images so category transitions are instantaneous
  useEffect(() => {
    GIFTING_CATEGORIES.forEach((cat) => {
      const img = new Image();
      img.src = cat.image;
    });
  }, []);

  return (
    <section
      id="gifting"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8F5EF] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-10 lg:mb-24 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <SectionEyebrow className="mb-6">The Art of Gifting</SectionEyebrow>
            <h2 className="font-serif text-[clamp(2.7rem,5.2vw,4.6rem)] font-light leading-[1.03] text-[#30251F]">
              <SplitLineReveal
                lines={[
                  <span key="g1">A Gift</span>,
                  <span key="g2" className="italic text-[#8C6D34]">
                    Beyond Time.
                  </span>,
                ]}
              />
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
            className="max-w-sm font-sans text-[14px] font-light leading-relaxed text-[#30251F]/72"
          >
            Every creation departs our atelier nestled inside deep burgundy velvet,
            bound in champagne-gold satin ribbon, and accompanied by a hand-calligraphed
            keepsake card.
          </motion.p>
        </div>

        {/* Interactive Feature Composition */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Featured Crossfading Visual with Scroll Parallax & Gold Sheen */}
          <motion.div style={{ y: frameY }} className="lg:col-span-7 will-change-transform">
            <div className="gold-sheen group relative overflow-hidden border border-[#D6B77A]/35 bg-[#EFE9DC] p-3 sm:p-4 transition-colors duration-500 hover:border-[#D6B77A]/70">
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeCategory.id}
                    src={activeCategory.image}
                    alt={activeCategory.alt}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.85, ease: LUXURY_EASE }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1511]/45 via-transparent to-transparent"
                />

                {/* Subtle bottom overlay caption */}
                <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between text-[#FFFFFF]">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.28em] text-[#E8D5A7]">
                      {activeCategory.eyebrow}
                    </span>
                    <span className="font-serif text-2xl font-light italic sm:text-3xl">
                      {activeCategory.title}
                    </span>
                  </div>
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                    className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#E8D5A7]/50 bg-[#1D1511]/40 text-[#E8D5A7] backdrop-blur-sm sm:flex"
                  >
                    <Gift className="h-4 w-4" strokeWidth={1.35} />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: 3 Elegant Category Selectors */}
          <div className="flex flex-col lg:col-span-5">
            <GoldHairline color="bg-[#D6B77A]/40" className="mb-2 w-full" />

            <div className="divide-y divide-[#D6B77A]/30">
              {GIFTING_CATEGORIES.map((cat, idx) => {
                const isSelected = cat.id === selectedId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedId(cat.id)}
                    className="group w-full py-7 text-left transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-xs tracking-[0.22em] text-[#9A7A3C]">
                          0{idx + 1}
                        </span>
                        <h3
                          className={`font-serif text-3xl font-light transition-colors duration-300 ${
                            isSelected
                              ? "italic text-[#542B38]"
                              : "text-[#30251F]/78 group-hover:text-[#30251F]"
                          }`}
                        >
                          {cat.title}
                        </h3>
                      </div>

                      <span
                        className={`h-2 w-2 rotate-45 border transition-all duration-500 ${
                          isSelected
                            ? "border-[#542B38] bg-[#542B38] scale-110"
                            : "border-[#D6B77A] bg-transparent group-hover:border-[#542B38]"
                        }`}
                      />
                    </div>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isSelected ? "auto" : 0,
                        opacity: isSelected ? 1 : 0,
                      }}
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 pl-9 font-sans text-[13px] font-light leading-relaxed text-[#30251F]/72">
                        {cat.description}
                      </p>
                    </motion.div>
                  </button>
                );
              })}
            </div>

            <GoldHairline color="bg-[#D6B77A]/40" className="mb-9 w-full" />

            <div className="flex flex-wrap items-center justify-between gap-6">
              <button
                type="button"
                onClick={onOpenGiftInquiry}
                className="group inline-flex items-center gap-3 border border-[#30251F] bg-[#30251F] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F8F5EF] transition-all duration-500 hover:border-[#542B38] hover:bg-[#542B38]"
              >
                <span>Personalize Your Gift</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </button>

              <span className="font-serif text-sm italic text-[#8C6D34]">
                Complimentary Ribbon & Note
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
