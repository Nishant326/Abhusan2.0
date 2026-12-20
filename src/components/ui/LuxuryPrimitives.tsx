import React, { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Animated champagne-gold hairline rule that draws across on scroll view.
 */
export function GoldHairline({
  className = "",
  color = "bg-[#D6B77A]",
  delay = 0,
  origin = "left",
}: {
  className?: string;
  color?: string;
  delay?: number;
  origin?: "left" | "center" | "right";
}) {
  const originClass =
    origin === "center"
      ? "origin-center"
      : origin === "right"
        ? "origin-right"
        : "origin-left";

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 1.1, delay, ease: LUXURY_EASE }}
      className={`h-[1px] ${originClass} ${color} ${className}`}
    />
  );
}

/**
 * Editorial masked line reveal for large serif headlines.
 * Observes the outer non-transformed wrapper with `useInView` so the
 * translated inner lines always trigger reliably across all viewports.
 */
export function SplitLineReveal({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  stagger = 0.12,
  immediate = false,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(wrapperRef, { once: true, amount: 0.1 });
  const shouldShow = immediate || inView;

  return (
    <span ref={wrapperRef} className={`block ${className}`}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={`block ${lineClassName}`}
            initial={{ y: "105%", opacity: 0 }}
            animate={
              shouldShow
                ? { y: "0%", opacity: 1 }
                : { y: "105%", opacity: 0 }
            }
            transition={{
              duration: 1.0,
              delay: delay + index * stagger,
              ease: LUXURY_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Subtle eyebrow section label paired with a delicate diamond glyph.
 */
export function SectionEyebrow({
  children,
  light = false,
  className = "",
  immediate = false,
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const shouldShow = immediate || inView;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.85, ease: LUXURY_EASE }}
      className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] ${
        light ? "text-[#E8D5A7]" : "text-[#9A7A3C]"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-[5px] w-[5px] rotate-45 ${
          light ? "bg-[#E8D5A7]" : "bg-[#D6B77A]"
        }`}
      />
      <span>{children}</span>
    </motion.div>
  );
}

/**
 * Refined ambient gold stardust particles that gently drift without distracting.
 */
const GLINTS = [
  { left: "12%", top: "24%", size: 3, delay: "0s", duration: "7.2s" },
  { left: "28%", top: "68%", size: 2, delay: "1.4s", duration: "6.4s" },
  { left: "44%", top: "18%", size: 3, delay: "2.1s", duration: "8.1s" },
  { left: "66%", top: "32%", size: 2, delay: "0.7s", duration: "5.9s" },
  { left: "79%", top: "62%", size: 4, delay: "2.9s", duration: "7.8s" },
  { left: "88%", top: "22%", size: 2, delay: "1.1s", duration: "6.8s" },
  { left: "58%", top: "78%", size: 2, delay: "3.4s", duration: "7.5s" },
  { left: "22%", top: "45%", size: 2, delay: "0.4s", duration: "8.4s" },
];

export function GoldDustField({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {GLINTS.map((g, i) => (
        <span
          key={i}
          className="animate-float-glint absolute rounded-full bg-[#F3E4BF]"
          style={{
            left: g.left,
            top: g.top,
            width: `${g.size}px`,
            height: `${g.size}px`,
            boxShadow: `0 0 ${g.size * 5}px rgba(232, 213, 167, 0.9)`,
            animationDelay: g.delay,
            animationDuration: g.duration,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Engraved AURELLE diamond crest mark (minimal vector SVG).
 */
export function AurelleCrest({
  className = "h-6 w-6",
  strokeColor = "currentColor",
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3L31 18L18 33L5 18L18 3Z"
        stroke={strokeColor}
        strokeWidth="1"
      />
      <path
        d="M18 9L25 18L18 27L11 18L18 9Z"
        stroke={strokeColor}
        strokeWidth="0.75"
        opacity="0.7"
      />
      <circle cx="18" cy="18" r="1.4" fill={strokeColor} />
    </svg>
  );
}

/**
 * Razor-thin champagne-gold scroll progress indicator pinned along the viewport top.
 */
export function ScrollProgressRibbon() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#B5914B] via-[#F3E4BF] to-[#D6B77A]"
    />
  );
}

/**
 * Continuous editorial marquee ribbon celebrating ABHUSAN Indian heritage & craft.
 */
const MARQUEE_ITEMS = [
  "BIS Hallmarked 18K & 22K Gold",
  "Handcrafted in Johari Bazaar, Jaipur",
  "GIA & IGI Certified Natural Diamonds",
  "Insured Pan-India Armoured Delivery",
  "Complimentary Burgundy Velvet Coffret",
  "Heritage Since 1954",
];

export function HeritageMarquee() {
  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-wrap relative w-full overflow-hidden border-y border-[#D6B77A]/35 bg-[#1D1511] py-4 text-[#E8D5A7]"
      aria-label="Abhusan craft and service highlights"
    >
      <div className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap">
        {track.map((item, idx) => (
          <div key={idx} className="inline-flex items-center gap-12">
            <span className="font-display text-[10px] tracking-[0.32em] uppercase text-[#F3E4BF]/90">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-[5px] w-[5px] rotate-45 bg-[#D6B77A]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
