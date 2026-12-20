import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Instagram, Globe, Mail, MapPin, Check } from "lucide-react";
import { AurelleCrest, GoldHairline, LUXURY_EASE } from "./ui/LuxuryPrimitives";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#2A151C] via-[#221217] to-[#1A120E] text-[#F8F5EF]">
      {/* Delicate top gold border line */}
      <GoldHairline
        color="bg-gradient-to-r from-transparent via-[#D6B77A]/70 to-transparent"
        origin="center"
        className="w-full"
      />

      <div className="mx-auto max-w-[1440px] px-6 pt-24 pb-12 sm:px-10 lg:px-14 lg:pt-28">
        {/* Top Row: Monumental Editorial Brand Mark + Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="grid grid-cols-1 gap-14 border-b border-[#E8D5A7]/15 pb-16 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <AurelleCrest className="h-7 w-7" strokeColor="#D6B77A" />
              <span className="font-display text-3xl tracking-[0.38em] text-[#FFFFFF] sm:text-4xl">
                ABHUSAN
              </span>
            </div>
            <p className="mt-4 font-serif text-xl italic tracking-[0.06em] text-[#E8D5A7]">
              House of Fine Indian Jewellery.
            </p>
            <p className="mt-6 max-w-md font-sans text-[13px] font-light leading-relaxed text-[#F8F5EF]/65">
              An independent Indian fine jewellery house dedicated to BIS-hallmarked 18K & 22K
              champagne gold, certified natural diamonds, and modern heirlooms handcrafted in
              Jaipur to endure beyond generations.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#E8D5A7]">
              The Private Journal
            </span>
            <h3 className="mt-3 font-serif text-3xl font-light text-[#FFFFFF]">
              Receive quiet invitations & new releases.
            </h3>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 inline-flex items-center gap-2.5 border border-[#D6B77A]/40 bg-[#D6B77A]/10 px-5 py-3.5 text-xs tracking-[0.16em] text-[#F3E4BF]"
              >
                <Check className="h-4 w-4 text-[#E8D5A7]" strokeWidth={1.6} />
                <span>Welcome to the Abhusan private circle.</span>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end"
              >
                <div className="flex-1">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full border-b border-[#E8D5A7]/40 bg-transparent py-3 text-sm font-light tracking-[0.06em] text-[#FFFFFF] placeholder:text-[#F8F5EF]/40 focus:border-[#E8D5A7] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex shrink-0 items-center justify-center gap-2.5 border border-[#E8D5A7]/50 px-6 py-3 text-[10px] font-medium uppercase tracking-[0.26em] text-[#E8D5A7] transition-all duration-400 hover:bg-[#D6B77A] hover:text-[#1D1511]"
                >
                  <span>Subscribe</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </button>
              </form>
            )}
          </div>
        </motion.div>

        {/* Middle Row: Staggered Columns */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-2 gap-10 py-16 md:grid-cols-4 lg:gap-12"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: LUXURY_EASE } },
            }}
          >
            <h4 className="mb-5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#D6B77A]">
              Collections
            </h4>
            <ul className="space-y-3 text-[13px] font-light text-[#F8F5EF]/72">
              <li>
                <a href="#collections" className="transition-colors hover:text-[#E8D5A7]">
                  The Eternal Rings
                </a>
              </li>
              <li>
                <a href="#collections" className="transition-colors hover:text-[#E8D5A7]">
                  Celestial Necklaces
                </a>
              </li>
              <li>
                <a href="#collections" className="transition-colors hover:text-[#E8D5A7]">
                  Signature Earrings
                </a>
              </li>
              <li>
                <a href="#buy" className="transition-colors hover:text-[#E8D5A7]">
                  Buy Online
                </a>
              </li>
              <li>
                <a href="#signature" className="transition-colors hover:text-[#E8D5A7]">
                  Heritage Archive
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: LUXURY_EASE } },
            }}
          >
            <h4 className="mb-5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#D6B77A]">
              About Us
            </h4>
            <ul className="space-y-3 text-[13px] font-light text-[#F8F5EF]/72">
              <li>
                <a href="#craftsmanship" className="transition-colors hover:text-[#E8D5A7]">
                  Savoir-Faire
                </a>
              </li>
              <li>
                <a href="#unveiling" className="transition-colors hover:text-[#E8D5A7]">
                  The Unveiling
                </a>
              </li>
              <li>
                <a href="#campaign" className="transition-colors hover:text-[#E8D5A7]">
                  Campaign Journal
                </a>
              </li>
              <li>
                <a href="#gifting" className="transition-colors hover:text-[#E8D5A7]">
                  Bespoke Gifting
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: LUXURY_EASE } },
            }}
          >
            <h4 className="mb-5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#D6B77A]">
              Contact
            </h4>
            <ul className="space-y-3 text-[13px] font-light text-[#F8F5EF]/72">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D6B77A]" strokeWidth={1.4} />
                <span>Johari Bazaar, Jaipur</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D6B77A]" strokeWidth={1.4} />
                <span>atelier@abhusan.in</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D6B77A]" strokeWidth={1.4} />
                <span>Jaipur · Mumbai · New Delhi</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: LUXURY_EASE } },
            }}
          >
            <h4 className="mb-5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#D6B77A]">
              Follow the Maison
            </h4>
            <div className="flex items-center gap-3">
              {[
                { label: "Instagram", icon: Instagram },
                { label: "Email", icon: Mail },
                { label: "Maison Worldwide", icon: Globe },
              ].map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8D5A7]/30 text-[#E8D5A7] transition-all duration-400 hover:border-[#E8D5A7] hover:bg-[#D6B77A] hover:text-[#1D1511]"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.35} />
                </a>
              ))}
            </div>
            <p className="mt-5 font-serif text-sm italic text-[#E8D5A7]/70">
              Private salon hours by appointment.
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E8D5A7]/12 pt-8 text-[11px] font-light tracking-[0.16em] text-[#F8F5EF]/50 sm:flex-row">
          <span>© {new Date().getFullYear()} ABHUSAN Fine Jewellery India. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#top" className="transition-colors hover:text-[#E8D5A7]">
              Privacy
            </a>
            <a href="#top" className="transition-colors hover:text-[#E8D5A7]">
              Terms
            </a>
            <a href="#top" className="transition-colors hover:text-[#E8D5A7]">
              Ethics
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
