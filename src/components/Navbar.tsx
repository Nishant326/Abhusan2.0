import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/aurelle";
import { AurelleCrest, LUXURY_EASE } from "./ui/LuxuryPrimitives";

interface NavbarProps {
  bagCount: number;
  onOpenSearch: () => void;
  onOpenBag: () => void;
  onOpenAccount: () => void;
}

export function Navbar({ bagCount, onOpenSearch, onOpenBag, onOpenAccount }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const iconColorClass = scrolled
    ? "text-[#30251F] hover:text-[#9A7A3C]"
    : "text-[#F8F5EF] hover:text-[#E8D5A7]";

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.0, ease: LUXURY_EASE }}
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-700 ease-out ${
          scrolled
            ? "border-b border-[#D6B77A]/30 bg-[#F8F5EF]/90 py-3.5 shadow-[0_8px_30px_rgba(48,37,31,0.06)] backdrop-blur-md"
            : "border-b border-[#F8F5EF]/10 bg-gradient-to-b from-[#1D1511]/45 via-[#1D1511]/18 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Left: Mobile toggle + Desktop Nav */}
          <div className="flex flex-1 items-center gap-7">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className={`inline-flex items-center justify-center p-1 transition-colors lg:hidden ${iconColorClass}`}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.35} />
            </button>

            <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`editorial-link text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                    scrolled
                      ? "text-[#30251F]/85 hover:text-[#9A7A3C]"
                      : "text-[#F8F5EF]/90 hover:text-[#E8D5A7]"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center: Engraved AURELLE Wordmark */}
          <a
            href="#top"
            className="group flex flex-col items-center gap-0.5 text-center"
            aria-label="Abhusan Home"
          >
            <div className="flex items-center gap-2.5">
              <AurelleCrest
                className="h-4 w-4 transition-transform duration-700 group-hover:rotate-45"
                strokeColor={scrolled ? "#B5914B" : "#E8D5A7"}
              />
              <span
                className={`font-display text-xl tracking-[0.34em] transition-colors duration-500 sm:text-[23px] ${
                  scrolled ? "text-[#30251F]" : "text-[#FFFFFF]"
                }`}
              >
                ABHUSAN
              </span>
            </div>
            <span
              className={`hidden font-serif text-[10px] italic tracking-[0.28em] transition-colors duration-500 sm:block ${
                scrolled ? "text-[#9A7A3C]" : "text-[#E8D5A7]/85"
              }`}
            >
              Jaipur · Fine Jewellery
            </span>
          </a>

          {/* Right: Utility Icons */}
          <div className="flex flex-1 items-center justify-end gap-5 sm:gap-6">
            <button
              type="button"
              onClick={onOpenSearch}
              className={`group relative p-1 transition-colors duration-300 ${iconColorClass}`}
              aria-label="Search creations"
            >
              <Search className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-105" strokeWidth={1.3} />
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              className={`group relative hidden p-1 transition-colors duration-300 sm:inline-flex ${iconColorClass}`}
              aria-label="Client account"
            >
              <User className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-105" strokeWidth={1.3} />
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              className={`group relative inline-flex items-center gap-1.5 p-1 transition-colors duration-300 ${iconColorClass}`}
              aria-label={`Shopping bag with ${bagCount} items`}
            >
              <ShoppingBag className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-105" strokeWidth={1.3} />
              <span
                className={`text-[10px] font-medium tracking-[0.12em] ${
                  scrolled ? "text-[#30251F]" : "text-[#E8D5A7]"
                }`}
              >
                ({bagCount})
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Editorial Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#1D1511] px-8 py-8 text-[#F8F5EF]"
          >
            <div className="flex items-center justify-between border-b border-[#D6B77A]/20 pb-5">
              <div className="flex items-center gap-2.5">
                <AurelleCrest className="h-4 w-4" strokeColor="#D6B77A" />
                <span className="font-display text-lg tracking-[0.32em]">ABHUSAN</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#E8D5A7] transition-transform hover:rotate-90"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" strokeWidth={1.25} />
              </button>
            </div>

            <nav className="flex flex-col gap-7 py-10" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + idx * 0.08, duration: 0.65, ease: LUXURY_EASE }}
                  className="flex items-baseline justify-between border-b border-[#F8F5EF]/10 pb-4 font-serif text-4xl font-light text-[#F8F5EF] transition-colors hover:text-[#E8D5A7]"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#D6B77A]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
              <motion.a
                href="#gifting"
                onClick={() => setMobileMenuOpen(false)}
                initial={{ x: -24, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.42, duration: 0.65, ease: LUXURY_EASE }}
                className="flex items-baseline justify-between border-b border-[#F8F5EF]/10 pb-4 font-serif text-4xl font-light text-[#F8F5EF] transition-colors hover:text-[#E8D5A7]"
              >
                <span>Gifting</span>
                <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#D6B77A]">
                  05
                </span>
              </motion.a>
            </nav>

            <div className="flex items-center justify-between border-t border-[#D6B77A]/20 pt-6 text-[11px] uppercase tracking-[0.24em] text-[#E8D5A7]/70">
              <span>The Art of Becoming.</span>
              <span>Jaipur · Mumbai · New Delhi</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
