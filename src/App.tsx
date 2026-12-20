import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { HeritageMarquee, ScrollProgressRibbon } from "./components/ui/LuxuryPrimitives";
import { UnveilingScrollytelling } from "./components/UnveilingScrollytelling";
import { CollectionsSection } from "./components/CollectionsSection";
import { SignatureJewellery } from "./components/SignatureJewellery";
import { BuySection } from "./components/BuySection";
import { CraftsmanshipSection } from "./components/CraftsmanshipSection";
import { EmotionalCampaign } from "./components/EmotionalCampaign";
import { GiftingSection } from "./components/GiftingSection";
import { Footer } from "./components/Footer";
import {
  BagDrawer,
  CheckoutDrawer,
  ConciergeModal,
  PieceQuickView,
  SearchOverlay,
} from "./components/AtelierDrawers";
import {
  PURITY_OPTIONS,
  type BagEntry,
  type JewelleryPiece,
} from "./data/aurelle";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [bagItems, setBagItems] = useState<BagEntry[]>([]);
  const [checkoutItems, setCheckoutItems] = useState<BagEntry[]>([]);
  const [selectedPiece, setSelectedPiece] = useState<JewelleryPiece | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [conciergeMode, setConciergeMode] = useState<"appointment" | "account" | null>(
    null
  );

  // Brief luxury preloader lift
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1250);
    return () => window.clearTimeout(timer);
  }, []);

  // Initialize smooth Lenis scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  const handleAddToBag = (
    piece: JewelleryPiece,
    size?: string,
    purity?: string
  ) => {
    const chosenSize = size || piece.sizes[0];
    const chosenPurity = purity || PURITY_OPTIONS[0];
    setBagItems((prev) => {
      const existingIdx = prev.findIndex(
        (e) =>
          e.piece.id === piece.id &&
          e.size === chosenSize &&
          e.purity === chosenPurity
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + 1,
        };
        return updated;
      }
      return [
        ...prev,
        { piece, size: chosenSize, purity: chosenPurity, quantity: 1 },
      ];
    });
    setBagOpen(true);
  };

  const handleBuyNow = (
    piece: JewelleryPiece,
    size?: string,
    purity?: string
  ) => {
    const chosenSize = size || piece.sizes[0];
    const chosenPurity = purity || PURITY_OPTIONS[0];
    setCheckoutItems([
      { piece, size: chosenSize, purity: chosenPurity, quantity: 1 },
    ]);
    setCheckoutOpen(true);
  };

  const handleProceedBagCheckout = () => {
    setCheckoutItems(bagItems);
    setCheckoutOpen(true);
  };

  const handleRemoveFromBag = (index: number) => {
    setBagItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleExploreCategory = (category: string) => {
    setActiveFilter(category);
    const target = document.getElementById("signature");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const totalBagCount = bagItems.reduce((sum, e) => sum + e.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#F8F5EF] text-[#30251F]">
        <ScrollProgressRibbon />
        <Preloader visible={loading} />

        <Navbar
          bagCount={totalBagCount}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenBag={() => setBagOpen(true)}
          onOpenAccount={() => setConciergeMode("account")}
        />

        <main>
          <HeroSection ready={!loading} />
          <UnveilingScrollytelling />
          <HeritageMarquee />
          <CollectionsSection onExploreCategory={handleExploreCategory} />
          <SignatureJewellery
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            onSelectPiece={setSelectedPiece}
            onAddToBag={(piece) => handleAddToBag(piece)}
          />
          <BuySection onAddToBag={handleAddToBag} onBuyNow={handleBuyNow} />
          <CraftsmanshipSection />
          <EmotionalCampaign
            onBookAppointment={() => setConciergeMode("appointment")}
          />
          <GiftingSection
            onOpenGiftInquiry={() => setConciergeMode("appointment")}
          />
        </main>

        <Footer />

        {/* Interactive Boutique Overlays */}
        <PieceQuickView
          piece={selectedPiece}
          onClose={() => setSelectedPiece(null)}
          onAddToBag={(piece) => handleAddToBag(piece)}
          onBuyNow={(piece) => handleBuyNow(piece)}
        />
        <SearchOverlay
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectPiece={setSelectedPiece}
        />
        <BagDrawer
          open={bagOpen}
          items={bagItems}
          onClose={() => setBagOpen(false)}
          onRemove={handleRemoveFromBag}
          onProceedToCheckout={handleProceedBagCheckout}
        />
        <CheckoutDrawer
          open={checkoutOpen}
          items={checkoutItems}
          onClose={() => setCheckoutOpen(false)}
          onOrderComplete={() => {
            if (checkoutItems === bagItems) setBagItems([]);
          }}
        />
        <ConciergeModal
          mode={conciergeMode}
          onClose={() => setConciergeMode(null)}
        />
      </div>
    </MotionConfig>
  );
}
