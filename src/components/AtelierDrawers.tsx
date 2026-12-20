import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Search,
  ShoppingBag,
  Trash2,
  Check,
  Sparkles,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Landmark,
  Store,
} from "lucide-react";
import {
  SIGNATURE_PIECES,
  formatINR,
  type BagEntry,
  type JewelleryPiece,
} from "../data/aurelle";
import { LUXURY_EASE } from "./ui/LuxuryPrimitives";

interface PieceQuickViewProps {
  piece: JewelleryPiece | null;
  onClose: () => void;
  onAddToBag: (piece: JewelleryPiece) => void;
  onBuyNow: (piece: JewelleryPiece) => void;
}

export function PieceQuickView({
  piece,
  onClose,
  onAddToBag,
  onBuyNow,
}: PieceQuickViewProps) {
  return (
    <AnimatePresence>
      {piece && (
        <motion.div
          key="quick-view-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1D1511]/72 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden bg-[#F8F5EF] shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail view"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#30251F]/15 bg-[#F8F5EF]/90 text-[#30251F] transition-colors hover:bg-[#30251F] hover:text-[#F8F5EF]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="aspect-[4/5] w-full overflow-hidden bg-[#EFE9DC] md:aspect-auto">
              <img
                src={piece.image}
                alt={piece.alt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-8 sm:p-10">
              <div>
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#9A7A3C]">
                  {piece.category} {piece.edition ? `· ${piece.edition}` : ""}
                </span>
                <h3 className="mt-3 font-serif text-4xl font-light text-[#30251F]">
                  {piece.name}
                </h3>
                <p className="mt-2 font-serif text-2xl text-[#542B38]">
                  {piece.price}
                </p>

                <div className="my-6 h-[1px] w-16 bg-[#D6B77A]/60" />

                <p className="font-sans text-sm font-light leading-relaxed text-[#30251F]/76">
                  {piece.description}
                </p>

                <dl className="mt-7 space-y-3 border-t border-[#D6B77A]/25 pt-6 text-xs">
                  <div className="flex justify-between">
                    <dt className="uppercase tracking-[0.2em] text-[#30251F]/55">
                      Hallmark
                    </dt>
                    <dd className="text-[#30251F]">{piece.hallmark}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="uppercase tracking-[0.2em] text-[#30251F]/55">
                      Metal
                    </dt>
                    <dd className="text-[#30251F]">{piece.metal}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="uppercase tracking-[0.2em] text-[#30251F]/55">
                      Stone
                    </dt>
                    <dd className="text-[#30251F]">{piece.carat}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="uppercase tracking-[0.2em] text-[#30251F]/55">
                      Packaging
                    </dt>
                    <dd className="text-[#30251F]">Burgundy Velvet Coffret</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onBuyNow(piece);
                    onClose();
                  }}
                  className="w-full border border-[#30251F] bg-[#30251F] py-4 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F8F5EF] transition-colors duration-400 hover:border-[#542B38] hover:bg-[#542B38]"
                >
                  Buy Now
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(piece);
                    onClose();
                  }}
                  className="w-full border border-[#D6B77A] bg-transparent py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#30251F] transition-colors hover:bg-[#D6B77A]/20"
                >
                  Add to Selection Bag
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface SearchDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectPiece: (piece: JewelleryPiece) => void;
}

export function SearchOverlay({ open, onClose, onSelectPiece }: SearchDrawerProps) {
  const [query, setQuery] = useState("");
  const results = SIGNATURE_PIECES.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#1D1511]/65 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full border-b border-[#D6B77A]/30 bg-[#F8F5EF] px-6 py-10 shadow-xl sm:px-10 lg:px-14"
          >
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center gap-4 border-b border-[#30251F]/25 pb-4">
                <Search className="h-5 w-5 text-[#9A7A3C]" strokeWidth={1.4} />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Noor pendant, kadas, solitaire rings..."
                  className="w-full bg-transparent font-serif text-2xl font-light text-[#30251F] placeholder:text-[#30251F]/35 focus:outline-none sm:text-3xl"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="p-2 text-[#30251F]/70 hover:text-[#30251F]"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
                {results.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectPiece(item);
                    }}
                    className="group text-left"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-[#EFE9DC]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2.5 font-serif text-lg text-[#30251F]">
                      {item.name}
                    </p>
                    <p className="text-[11px] tracking-[0.08em] text-[#9A7A3C]">
                      {item.price}
                    </p>
                  </button>
                ))}
              </div>
              {results.length === 0 && (
                <p className="py-10 text-center font-serif text-xl italic text-[#30251F]/60">
                  No creations match your inquiry.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface BagDrawerProps {
  open: boolean;
  items: BagEntry[];
  onClose: () => void;
  onRemove: (index: number) => void;
  onProceedToCheckout: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onRemove,
  onProceedToCheckout,
}: BagDrawerProps) {
  const subtotal = items.reduce(
    (sum, entry) => sum + entry.piece.priceValue * entry.quantity,
    0
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="bag-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex justify-end bg-[#1D1511]/60 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col justify-between bg-[#F8F5EF] p-8 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#D6B77A]/35 pb-5">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-4 w-4 text-[#9A7A3C]" strokeWidth={1.5} />
                  <h3 className="font-serif text-2xl font-light text-[#30251F]">
                    Shopping Bag
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close bag"
                  className="p-1 text-[#30251F]/70 hover:text-[#30251F]"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <Sparkles className="mb-4 h-6 w-6 text-[#D6B77A]" strokeWidth={1.2} />
                  <p className="font-serif text-2xl font-light text-[#30251F]">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-xs font-light leading-relaxed text-[#30251F]/60">
                    Visit the Buy section to choose gold purity, size, and reserve your
                    heirloom.
                  </p>
                </div>
              ) : (
                <ul className="mt-6 max-h-[56vh] space-y-5 overflow-y-auto pr-1">
                  {items.map((entry, idx) => (
                    <li
                      key={`${entry.piece.id}-${entry.size}-${idx}`}
                      className="flex gap-4 border-b border-[#D6B77A]/20 pb-5"
                    >
                      <img
                        src={entry.piece.image}
                        alt={entry.piece.alt}
                        className="h-24 w-20 shrink-0 bg-[#EFE9DC] object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="font-serif text-lg text-[#30251F]">
                            {entry.piece.name}
                          </p>
                          <p className="text-[10px] uppercase tracking-[0.16em] text-[#9A7A3C]">
                            {entry.purity} · Size {entry.size}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-base text-[#542B38]">
                            {formatINR(entry.piece.priceValue * entry.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemove(idx)}
                            aria-label={`Remove ${entry.piece.name}`}
                            className="text-[#30251F]/45 transition-colors hover:text-[#542B38]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.4} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#D6B77A]/35 pt-6">
                <div className="mb-2 flex items-baseline justify-between text-xs text-[#30251F]/65">
                  <span>Insured Delivery (India)</span>
                  <span className="text-[#8C6D34]">Complimentary</span>
                </div>
                <div className="mb-5 flex items-baseline justify-between">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#30251F]/65">
                    Subtotal (excl. 3% GST)
                  </span>
                  <span className="font-serif text-2xl text-[#30251F]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onProceedToCheckout();
                  }}
                  className="w-full border border-[#30251F] bg-[#30251F] py-4 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F8F5EF] transition-colors hover:border-[#542B38] hover:bg-[#542B38]"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CheckoutDrawerProps {
  open: boolean;
  items: BagEntry[];
  onClose: () => void;
  onOrderComplete: () => void;
}

const PAYMENT_MODES = [
  { id: "upi", label: "UPI", icon: Smartphone },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "netbanking", label: "Net Banking", icon: Landmark },
  { id: "salon", label: "Pay at Salon", icon: Store },
];

export function CheckoutDrawer({
  open,
  items,
  onClose,
  onOrderComplete,
}: CheckoutDrawerProps) {
  const [paymentMode, setPaymentMode] = useState("upi");
  const [giftWrap, setGiftWrap] = useState(true);
  const [orderRef, setOrderRef] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.piece.priceValue * entry.quantity,
    0
  );
  const gst = Math.round(subtotal * 0.03);
  const total = subtotal + gst;

  const handleClose = () => {
    setOrderRef(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderRef(`ABH-2026-${randomCode}`);
    onOrderComplete();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="checkout-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[85] flex justify-end bg-[#1D1511]/70 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#F8F5EF] p-7 shadow-2xl sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-[#D6B77A]/35 pb-5">
              <div>
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#9A7A3C]">
                  Abhusan Boutique
                </span>
                <h3 className="mt-1 font-serif text-3xl font-light text-[#30251F]">
                  {orderRef ? "Order Confirmed" : "Secure Order Preview"}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close checkout"
                className="p-2 text-[#30251F]/65 hover:text-[#30251F]"
              >
                <X className="h-5 w-5" strokeWidth={1.4} />
              </button>
            </div>

            {orderRef ? (
              <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#D6B77A] bg-[#D6B77A]/15 text-[#542B38]">
                  <Check className="h-7 w-7" strokeWidth={1.6} />
                </div>
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#9A7A3C]">
                  Reference {orderRef}
                </span>
                <h4 className="mt-3 font-serif text-4xl font-light text-[#30251F]">
                  Dhanyavaad for choosing Abhusan.
                </h4>
                <p className="mt-4 max-w-sm text-xs font-light leading-relaxed text-[#30251F]/70">
                  This is a frontend hackathon demonstration order. No real payment was
                  charged. Our Jaipur concierge will confirm styling, BIS hallmark
                  certificate, and insured courier timing.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-9 border border-[#30251F] bg-[#30251F] px-9 py-3.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F8F5EF] transition-colors hover:bg-[#542B38]"
                >
                  Continue Exploring
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col justify-between gap-8">
                <div className="space-y-6">
                  {/* Order Summary Items */}
                  <div className="border border-[#D6B77A]/30 bg-[#FFFFFF] p-4">
                    <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#9A7A3C]">
                      Selected Jewellery ({items.length})
                    </p>
                    <div className="space-y-3">
                      {items.map((entry, idx) => (
                        <div
                          key={`${entry.piece.id}-chk-${idx}`}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={entry.piece.image}
                              alt={entry.piece.alt}
                              className="h-12 w-12 object-cover bg-[#EFE9DC]"
                            />
                            <div>
                              <p className="font-serif text-base text-[#30251F]">
                                {entry.piece.name}
                              </p>
                              <p className="text-[10px] text-[#30251F]/60">
                                {entry.purity} · Size {entry.size}
                              </p>
                            </div>
                          </div>
                          <span className="font-serif text-base text-[#542B38]">
                            {formatINR(entry.piece.priceValue * entry.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Details */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#9A7A3C]">
                      Delivery Details (India)
                    </p>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        className="border-b border-[#30251F]/25 bg-transparent py-2.5 text-sm text-[#30251F] placeholder:text-[#30251F]/40 focus:border-[#542B38] focus:outline-none"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="+91 Phone number"
                        className="border-b border-[#30251F]/25 bg-transparent py-2.5 text-sm text-[#30251F] placeholder:text-[#30251F]/40 focus:border-[#542B38] focus:outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Street address & landmark"
                      className="w-full border-b border-[#30251F]/25 bg-transparent py-2.5 text-sm text-[#30251F] placeholder:text-[#30251F]/40 focus:border-[#542B38] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="City (e.g., Jaipur)"
                        className="border-b border-[#30251F]/25 bg-transparent py-2.5 text-sm text-[#30251F] placeholder:text-[#30251F]/40 focus:border-[#542B38] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        placeholder="PIN Code"
                        className="border-b border-[#30251F]/25 bg-transparent py-2.5 text-sm text-[#30251F] placeholder:text-[#30251F]/40 focus:border-[#542B38] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Gift Wrap Toggle */}
                  <label className="flex cursor-pointer items-center justify-between border border-[#D6B77A]/30 bg-[#FFFFFF] px-4 py-3 text-xs">
                    <span className="text-[#30251F]/85">
                      Complimentary Burgundy Velvet Coffret & Calligraphy Card
                    </span>
                    <input
                      type="checkbox"
                      checked={giftWrap}
                      onChange={(e) => setGiftWrap(e.target.checked)}
                      className="accent-[#542B38]"
                    />
                  </label>

                  {/* Payment Preference */}
                  <div>
                    <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#9A7A3C]">
                      Payment Preference (Demo)
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {PAYMENT_MODES.map(({ id, label, icon: Icon }) => {
                        const active = paymentMode === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setPaymentMode(id)}
                            className={`flex flex-col items-center gap-1.5 border py-3 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                              active
                                ? "border-[#542B38] bg-[#542B38] text-[#F8F5EF]"
                                : "border-[#D6B77A]/35 bg-[#FFFFFF] text-[#30251F]/75 hover:border-[#9A7A3C]"
                            }`}
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.4} />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Totals + Submit */}
                <div className="border-t border-[#D6B77A]/35 pt-5">
                  <div className="space-y-1.5 text-xs text-[#30251F]/70">
                    <div className="flex justify-between">
                      <span>Jewellery Value</span>
                      <span>{formatINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (3% Jewellery Rate)</span>
                      <span>{formatINR(gst)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Insured Courier</span>
                      <span className="text-[#8C6D34]">Complimentary</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between border-t border-[#D6B77A]/25 pt-4">
                    <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#30251F]">
                      Total Payable
                    </span>
                    <span className="font-serif text-3xl text-[#542B38]">
                      {formatINR(total)}
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="mt-5 w-full border border-[#30251F] bg-[#30251F] py-4 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F8F5EF] transition-colors hover:border-[#542B38] hover:bg-[#542B38]"
                  >
                    Place Demo Order
                  </button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-[#30251F]/50">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#9A7A3C]" />
                    <span>Frontend preview only — no real payment is processed.</span>
                  </p>
                </div>
              </form>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ConciergeModalProps {
  mode: "appointment" | "account" | null;
  onClose: () => void;
}

export function ConciergeModal({ mode, onClose }: ConciergeModalProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          key="concierge-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1D1511]/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md border border-[#D6B77A]/35 bg-[#F8F5EF] p-9 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-1.5 text-[#30251F]/65 hover:text-[#30251F]"
            >
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>

            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#9A7A3C]">
              {mode === "account" ? "Client Salon" : "Abhusan Concierge"}
            </span>
            <h3 className="mt-2 font-serif text-3xl font-light text-[#30251F]">
              {mode === "account"
                ? "Private Member Access"
                : "Reserve a Salon Viewing"}
            </h3>
            <p className="mt-3 text-xs font-light leading-relaxed text-[#30251F]/70">
              {mode === "account"
                ? "Preview-only salon interface for hackathon demonstration. No authentication required."
                : "Visit us in Jaipur, Mumbai, or New Delhi—our advisor will arrange a tranquil private presentation."}
            </p>

            {submitted ? (
              <div className="mt-7 flex items-center gap-2.5 border border-[#D6B77A] bg-[#D6B77A]/12 p-4 text-xs text-[#30251F]">
                <Check className="h-4 w-4 text-[#9A7A3C]" />
                <span>
                  Dhanyavaad. Our Abhusan concierge has noted your invitation request.
                </span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-6 space-y-5"
              >
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  className="w-full border-b border-[#30251F]/25 bg-transparent py-2.5 text-sm text-[#30251F] placeholder:text-[#30251F]/40 focus:border-[#9A7A3C] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  className="w-full border-b border-[#30251F]/25 bg-transparent py-2.5 text-sm text-[#30251F] placeholder:text-[#30251F]/40 focus:border-[#9A7A3C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full border border-[#30251F] bg-[#30251F] py-3.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F8F5EF] transition-colors hover:bg-[#542B38]"
                >
                  {mode === "account" ? "Enter Preview" : "Request Invitation"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
