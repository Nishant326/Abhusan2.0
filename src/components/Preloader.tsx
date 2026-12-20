import { motion, AnimatePresence } from "framer-motion";
import { LUXURY_EASE } from "./ui/LuxuryPrimitives";

interface PreloaderProps {
  visible: boolean;
}

export function Preloader({ visible }: PreloaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="aurelle-preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1D1511] text-[#F8F5EF]"
          aria-label="Loading Abhusan"
        >
          {/* Ambient radial golden warmth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(214, 183, 122, 0.22) 0%, rgba(29, 21, 17, 0) 60%)",
            }}
          />

          <div className="relative flex flex-col items-center gap-6 px-6">
            {/* Animated diamond crest */}
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-11 w-11"
              aria-hidden="true"
            >
              <motion.path
                d="M24 4L42 24L24 44L6 24L24 4Z"
                stroke="#D6B77A"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
              />
              <motion.path
                d="M24 12L34 24L24 36L14 24L24 12Z"
                stroke="#E8D5A7"
                strokeWidth="0.75"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 0.85, delay: 0.2, ease: LUXURY_EASE }}
              />
              <motion.circle
                cx="24"
                cy="24"
                r="1.8"
                fill="#E8D5A7"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.55, ease: LUXURY_EASE }}
              />
            </svg>

            {/* Wordmark reveal */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: LUXURY_EASE }}
                className="font-display text-3xl tracking-[0.42em] text-[#F8F5EF] sm:text-4xl pl-[0.42em]"
              >
                A B H U S A N
              </motion.h1>
            </div>

            {/* Gold hairline loader */}
            <div className="h-[1px] w-40 overflow-hidden bg-[#D6B77A]/20">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.05, delay: 0.15, ease: LUXURY_EASE }}
                className="h-full w-full bg-gradient-to-r from-[#B5914B] via-[#E8D5A7] to-[#D6B77A]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="font-serif text-sm italic tracking-[0.22em] text-[#E8D5A7]"
            >
              House of Fine Indian Jewellery
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
