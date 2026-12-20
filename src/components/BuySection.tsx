import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  Gem,
  RefreshCw,
} from "lucide-react";
import {
  SIGNATURE_PIECES,
  PURITY_OPTIONS,
  formatINR,
  type JewelleryPiece,
} from "../data/aurelle";
import {
  GoldHairline,
  LUXURY_EASE,
  SectionEyebrow,
  SplitLineReveal,
} from "./ui/LuxuryPrimitives";

interface BuySectionProps {
  onAddToBag: (piece: JewelleryPiece, size: string, purity: string) => void;
  onBuyNow: (piece: JewelleryPiece, size: string, purity: string) => void;
}

const BUY_CATEGORIES = ["All", "Necklaces", "Rings", "Earrings", "Bracelets"];

type SortMode = "featured" | "price-asc" | "price-desc";

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "BIS Hallmarked Gold",
    subtitle: "HUID verified 18K & 22K purity",
  },
  {
    icon: Truck,
    title: "Insured India Delivery",
    subtitle: "Complimentary armoured courier",
  },
  {
    icon: Gem,
    title: "Certified Diamonds",
    subtitle: "GIA & IGI natural stones",
  },
  {
    icon: RefreshCw,
    title: "Lifetime Care & Exchange",
    subtitle: "Jaipur atelier service promise",
  },
];

function getPurityPrice(basePrice: number, purity: string): number {
  if (purity === "22K Heritage Gold") return Math.round(basePrice * 1.12);
  if (purity === "18K Rose Gold") return basePrice + 15000;
  return basePrice;
}

export function BuySection({ onAddToBag, onBuyNow }: BuySectionProps) {
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState<SortMode>("featured");

  // Track user-selected size & gold purity per product card
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [selectedPurities, setSelectedPurities] = useState<Record<string, string>>({});

  const visiblePieces = useMemo(() => {
    const filtered =
      category === "All"
        ? [...SIGNATURE_PIECES]
        : SIGNATURE_PIECES.filter((p) => p.category === category);

    if (sortBy === "price-asc") {
      filtered.sort((a, b) => a.priceValue - b.priceValue);
    } else if (sortBy === "price-desc") {
      filtered.sort((a, b) => b.priceValue - a.priceValue);
    }
    return filtered;
  }, [category, sortBy]);

  return (
    <section
      id="buy"
      className="relative overflow-hidden bg-[#FCFAF6] py-28 sm:py-36 lg:py-44"
    >
      {/* Subtle ivory architectural hairline top divider */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <GoldHairline color="bg-[#D6B77A]/45" className="mb-20 w-full" />

        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-10 lg:mb-20 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <SectionEyebrow className="mb-6">Private Boutique · Buy Online</SectionEyebrow>
            <h2 className="font-serif text-[clamp(2.7rem,5.2vw,4.6rem)] font-light leading-[1.03] text-[#30251F]">
              <SplitLineReveal
                lines={[
                  <span key="b1">Acquire Your</span>,
                  <span key="b2" className="italic text-[#8C6D34]">
                    Heirloom Today.
                  </span>,
                ]}
              />
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.9, delay: 0.15, ease: LUXURY_EASE }}
            className="max-w-sm font-sans text-[14px] font-light leading-relaxed text-[#30251F]/72"
          >
            Select your preferred gold purity and size to reserve directly from our
            Jaipur atelier. Every order ships insured across India with GST invoice and
            velvet gift coffret.
          </motion.p>
        </div>

        {/* Filter & Sort Controls */}
        <div className="mb-14 flex flex-col gap-6 border-b border-[#D6B77A]/30 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap items-center gap-6"
            role="tablist"
            aria-label="Filter boutique jewellery"
          >
            {BUY_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`relative pb-2 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors ${
                    active ? "text-[#30251F]" : "text-[#30251F]/50 hover:text-[#9A7A3C]"
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="buy-category-underline"
                      transition={{ duration: 0.4, ease: LUXURY_EASE }}
                      className="absolute right-0 -bottom-[1px] left-0 h-[1.5px] bg-[#542B38]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="buy-sort-select"
              className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#9A7A3C]"
            >
              Sort
            </label>
            <select
              id="buy-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="border-b border-[#D6B77A]/50 bg-transparent py-1.5 pr-4 text-xs font-light tracking-[0.06em] text-[#30251F] focus:border-[#542B38] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Shoppable Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visiblePieces.map((piece, idx) => {
              const activeSize = selectedSizes[piece.id] || piece.sizes[0];
              const activePurity = selectedPurities[piece.id] || PURITY_OPTIONS[0];
              const dynamicPrice = getPurityPrice(piece.priceValue, activePurity);

              return (
                <motion.article
                  layout
                  key={piece.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.85,
                    delay: (idx % 3) * 0.08,
                    ease: LUXURY_EASE,
                  }}
                  className="group flex flex-col border border-[#D6B77A]/28 bg-[#FFFFFF] shadow-[0_12px_40px_rgba(48,37,31,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D6B77A]/70 hover:shadow-[0_24px_60px_rgba(48,37,31,0.1)]"
                >
                  {/* Image Header with Candlelight Gold Sheen */}
                  <div className="gold-sheen relative aspect-[4/4.2] w-full overflow-hidden bg-[#EFE9DC]">
                    <img
                      src={piece.image}
                      alt={piece.alt}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-107"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 z-10 border border-[#F8F5EF]/50 bg-[#1D1511]/60 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.22em] text-[#F3E4BF] backdrop-blur-sm">
                      {piece.hallmark}
                    </span>
                    {piece.edition && (
                      <span className="absolute top-4 right-4 z-10 bg-[#542B38]/90 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#F8F5EF]">
                        {piece.edition}
                      </span>
                    )}
                  </div>

                  {/* Purchase Details Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#9A7A3C]">
                        <span>{piece.category}</span>
                        <span>{piece.carat}</span>
                      </div>

                      <div className="mt-2 flex items-baseline justify-between gap-3">
                        <h3 className="font-serif text-2xl font-light text-[#30251F] sm:text-[26px]">
                          {piece.name}
                        </h3>
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={`${piece.id}-${dynamicPrice}`}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.25, ease: LUXURY_EASE }}
                            className="shrink-0 font-serif text-xl font-medium text-[#542B38]"
                          >
                            {formatINR(dynamicPrice)}
                          </motion.span>
                        </AnimatePresence>
                      </div>

                      <p className="mt-2 text-[12px] font-light leading-relaxed text-[#30251F]/65">
                        {piece.description}
                      </p>

                      {/* Gold Purity Selector */}
                      <div className="mt-5">
                        <span className="block text-[9px] font-medium uppercase tracking-[0.24em] text-[#30251F]/55">
                          Finish & Purity
                        </span>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {PURITY_OPTIONS.map((purity) => {
                            const shortLabel =
                              purity === "18K Champagne Gold"
                                ? "18K Champagne"
                                : purity === "22K Heritage Gold"
                                  ? "22K Gold"
                                  : "18K Rose";
                            const selected = activePurity === purity;
                            return (
                              <button
                                key={purity}
                                type="button"
                                onClick={() =>
                                  setSelectedPurities((prev) => ({
                                    ...prev,
                                    [piece.id]: purity,
                                  }))
                                }
                                className={`border px-2.5 py-1 text-[10px] tracking-[0.08em] transition-colors ${
                                  selected
                                    ? "border-[#30251F] bg-[#30251F] text-[#F8F5EF]"
                                    : "border-[#D6B77A]/40 bg-transparent text-[#30251F]/75 hover:border-[#9A7A3C]"
                                }`}
                              >
                                {shortLabel}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Size / Length Selector */}
                      <div className="mt-4">
                        <span className="block text-[9px] font-medium uppercase tracking-[0.24em] text-[#30251F]/55">
                          {piece.category === "Necklaces"
                            ? "Chain Length"
                            : piece.category === "Earrings"
                              ? "Drop Style"
                              : "Size (IN)"}
                        </span>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {piece.sizes.map((size) => {
                            const selected = activeSize === size;
                            return (
                              <button
                                key={size}
                                type="button"
                                onClick={() =>
                                  setSelectedSizes((prev) => ({
                                    ...prev,
                                    [piece.id]: size,
                                  }))
                                }
                                className={`border px-2.5 py-1 text-[10px] tracking-[0.08em] transition-colors ${
                                  selected
                                    ? "border-[#542B38] bg-[#542B38]/10 text-[#542B38] font-medium"
                                    : "border-[#D6B77A]/35 bg-transparent text-[#30251F]/70 hover:border-[#542B38]/50"
                                }`}
                              >
                                {size}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Purchase CTAs */}
                    <div className="mt-6 flex gap-2.5 border-t border-[#D6B77A]/25 pt-5">
                      <button
                        type="button"
                        onClick={() =>
                          onBuyNow(
                            {
                              ...piece,
                              priceValue: dynamicPrice,
                              price: formatINR(dynamicPrice),
                            },
                            activeSize,
                            activePurity
                          )
                        }
                        className="group/btn inline-flex flex-1 items-center justify-center gap-2 border border-[#30251F] bg-[#30251F] px-4 py-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#F8F5EF] transition-colors duration-400 hover:border-[#542B38] hover:bg-[#542B38]"
                      >
                        <span>Buy Now</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onAddToBag(
                            {
                              ...piece,
                              priceValue: dynamicPrice,
                              price: formatINR(dynamicPrice),
                            },
                            activeSize,
                            activePurity
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 border border-[#D6B77A] bg-transparent px-4 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#30251F] transition-colors hover:bg-[#D6B77A]/20"
                        aria-label={`Add ${piece.name} to bag`}
                      >
                        <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span className="hidden sm:inline">Bag</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Indian Fine Jewellery Trust Strip */}
        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-b border-[#D6B77A]/35 py-10 lg:grid-cols-4">
          {TRUST_PILLARS.map(({ icon: Icon, title, subtitle }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, delay: idx * 0.1, ease: LUXURY_EASE }}
              className="group/trust flex items-start gap-3.5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D6B77A]/45 bg-[#F8F5EF] text-[#9A7A3C] transition-all duration-500 group-hover/trust:border-[#542B38] group-hover/trust:bg-[#542B38] group-hover/trust:text-[#E8D5A7]">
                <Icon className="h-4 w-4 transition-transform duration-500 group-hover/trust:scale-110" strokeWidth={1.4} />
              </div>
              <div>
                <h4 className="font-serif text-lg font-medium text-[#30251F]">
                  {title}
                </h4>
                <p className="mt-0.5 text-[11px] font-light text-[#30251F]/65">
                  {subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
