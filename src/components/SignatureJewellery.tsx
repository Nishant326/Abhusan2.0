import { motion, AnimatePresence } from "framer-motion";
import { Plus, Eye } from "lucide-react";
import { SIGNATURE_PIECES, type JewelleryPiece } from "../data/aurelle";
import {
  GoldHairline,
  LUXURY_EASE,
  SectionEyebrow,
  SplitLineReveal,
} from "./ui/LuxuryPrimitives";

interface SignatureJewelleryProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  onSelectPiece: (piece: JewelleryPiece) => void;
  onAddToBag: (piece: JewelleryPiece) => void;
}

const FILTERS = ["All", "Necklaces", "Rings", "Earrings", "Bracelets"];

export function SignatureJewellery({
  activeFilter,
  onFilterChange,
  onSelectPiece,
  onAddToBag,
}: SignatureJewelleryProps) {
  const filteredPieces =
    activeFilter === "All"
      ? SIGNATURE_PIECES
      : SIGNATURE_PIECES.filter((p) => p.category === activeFilter);

  return (
    <section
      id="signature"
      className="relative bg-[#F1ECE1]/70 py-28 sm:py-36 lg:py-44"
    >
      {/* Top fine gold divider */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <GoldHairline color="bg-[#D6B77A]/40" className="mb-20 w-full" />

        {/* Header + Minimal Filter Tabs */}
        <div className="mb-16 flex flex-col justify-between gap-10 lg:mb-24 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <SectionEyebrow className="mb-6">Signature Jewellery</SectionEyebrow>
            <h2 className="font-serif text-[clamp(2.6rem,5vw,4.5rem)] font-light leading-[1.04] text-[#30251F]">
              <SplitLineReveal
                lines={[
                  <span key="s1">Icons of the</span>,
                  <span key="s2" className="italic text-[#8C6D34]">
                    Abhusan Archive
                  </span>,
                ]}
              />
            </h2>
          </div>

          {/* Minimalist Filter Bar */}
          <div
            className="flex flex-wrap items-center gap-6 border-b border-[#D6B77A]/25 pb-3"
            role="tablist"
            aria-label="Filter signature jewellery"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(filter)}
                  className={`relative pb-3 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 -mb-[13px] ${
                    isActive
                      ? "text-[#30251F]"
                      : "text-[#30251F]/50 hover:text-[#9A7A3C]"
                  }`}
                >
                  {filter}
                  {isActive && (
                    <motion.span
                      layoutId="signature-filter-indicator"
                      transition={{ duration: 0.45, ease: LUXURY_EASE }}
                      className="absolute right-0 bottom-0 left-0 h-[1px] bg-[#9A7A3C]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-24"
        >
          <AnimatePresence mode="popLayout">
            {filteredPieces.map((piece, idx) => {
              // Create an organic editorial gallery rhythm on desktop
              const spanClasses =
                filteredPieces.length <= 2
                  ? "lg:col-span-6"
                  : idx === 0
                    ? "lg:col-span-7"
                    : idx === 1
                      ? "lg:col-span-5 lg:mt-16"
                      : idx === 2
                        ? "lg:col-span-4"
                        : idx === 3
                          ? "lg:col-span-4 lg:mt-12"
                          : idx === 4
                            ? "lg:col-span-4"
                            : "lg:col-span-6 lg:col-start-4";

              const aspectClass =
                idx === 0 && filteredPieces.length > 2
                  ? "aspect-[16/11]"
                  : "aspect-[3/4]";

              return (
                <motion.article
                  layout
                  key={piece.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.9,
                    delay: (idx % 3) * 0.1,
                    ease: LUXURY_EASE,
                  }}
                  className={`group flex flex-col ${spanClasses}`}
                >
                  {/* Visual Container with Candlelight Sheen */}
                  <div className="gold-sheen relative overflow-hidden bg-[#EAE3D5]">
                    <motion.div
                      initial={{ clipPath: "inset(10% 0% 0% 0%)" }}
                      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 1.05, delay: (idx % 3) * 0.08, ease: LUXURY_EASE }}
                      className={`relative w-full overflow-hidden ${aspectClass}`}
                    >
                      <img
                        src={piece.image}
                        alt={piece.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-107"
                      />

                      {/* Subtle vignette for edition tag legibility */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1511]/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                    </motion.div>

                    {/* Edition label */}
                    {piece.edition && (
                      <span className="absolute top-4 left-4 z-10 border border-[#F8F5EF]/50 bg-[#1D1511]/55 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.26em] text-[#F3E4BF] backdrop-blur-sm">
                        {piece.edition}
                      </span>
                    )}

                    {/* Minimal Hover Action Strip */}
                    <div className="absolute right-4 bottom-4 left-4 z-10 flex items-center justify-between gap-2 translate-y-3 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => onSelectPiece(piece)}
                        className="inline-flex flex-1 items-center justify-center gap-2 border border-[#F8F5EF]/60 bg-[#F8F5EF]/95 px-4 py-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#30251F] backdrop-blur-sm transition-colors hover:bg-[#30251F] hover:text-[#F8F5EF]"
                      >
                        <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>View Detail</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToBag(piece)}
                        className="inline-flex items-center justify-center border border-[#D6B77A] bg-[#D6B77A] px-3.5 py-3 text-[#1D1511] transition-colors hover:bg-[#1D1511] hover:text-[#E8D5A7]"
                        aria-label={`Add ${piece.name} to bag`}
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>

                  {/* Editorial Piece Details */}
                  <div className="mt-5 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#9A7A3C]">
                      <span>{piece.category}</span>
                      <span>{piece.carat}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 border-b border-[#D6B77A]/30 pb-3">
                      <button
                        type="button"
                        onClick={() => onSelectPiece(piece)}
                        className="text-left font-serif text-2xl font-light text-[#30251F] transition-colors duration-300 hover:text-[#8C6D34] sm:text-[26px]"
                      >
                        {piece.name}
                      </button>
                      <span className="shrink-0 font-serif text-xl font-normal tracking-[0.03em] text-[#30251F]">
                        {piece.price}
                      </span>
                    </div>

                    <p className="mt-1.5 max-w-md font-sans text-[13px] font-light leading-relaxed text-[#30251F]/68">
                      {piece.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
