import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HERO_FRAME_PATH,
  SCRUB_END_FRAME,
  SCRUB_START_FRAME,
  STORY_BEATS,
  getFrameUrl,
} from "../data/aurelle";

gsap.registerPlugin(ScrollTrigger);

/**
 * Centerpiece Scrollytelling Chapter powered by the uploaded 240-frame
 * `jewellery_reveal` sequence inside public/frames/.
 *
 * Uses progressive loading (keyframe stride first, then intermediate frames)
 * so scrubbing feels responsive immediately without blocking initial paint.
 */
export function UnveilingScrollytelling() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const currentFrameRef = useRef<number>(SCRUB_START_FRAME);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [activeBeat, setActiveBeat] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  // Draw the nearest loaded frame with crisp hi-DPI cover fitting
  const renderFrame = (targetFrame: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const map = imagesRef.current;
    let img = map.get(targetFrame);

    if (!img || !img.complete || img.naturalWidth === 0) {
      // Find closest loaded frame so canvas never flashes blank
      let bestDist = Infinity;
      for (const [frameNum, candidate] of map.entries()) {
        if (candidate.complete && candidate.naturalWidth > 0) {
          const dist = Math.abs(frameNum - targetFrame);
          if (dist < bestDist) {
            bestDist = dist;
            img = candidate;
          }
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  };

  // Progressive frame loader: stride 6 first for instant feel, then stride 2 for buttery smoothness
  useEffect(() => {
    if (reducedMotion) return;

    let cancelled = false;
    const total = SCRUB_END_FRAME - SCRUB_START_FRAME;
    const loadQueue: number[] = [];
    const seen = new Set<number>();

    const enqueue = (n: number) => {
      if (n >= SCRUB_START_FRAME && n <= SCRUB_END_FRAME && !seen.has(n)) {
        seen.add(n);
        loadQueue.push(n);
      }
    };

    // Wave 1: key endpoints + hero midpoints
    enqueue(SCRUB_START_FRAME);
    enqueue(SCRUB_END_FRAME);
    enqueue(180);
    for (let f = SCRUB_START_FRAME; f <= SCRUB_END_FRAME; f += 6) enqueue(f);
    // Wave 2: silky intermediate frames
    for (let f = SCRUB_START_FRAME; f <= SCRUB_END_FRAME; f += 2) enqueue(f);

    let cursor = 0;
    const concurrency = 6;

    const loadNext = () => {
      if (cancelled || cursor >= loadQueue.length) return;
      const frameNum = loadQueue[cursor++];
      const img = new Image();
      img.decoding = "async";
      img.src = getFrameUrl(frameNum);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current.set(frameNum, img);
        if (Math.abs(frameNum - currentFrameRef.current) <= 6 || frameNum === SCRUB_START_FRAME) {
          renderFrame(currentFrameRef.current);
        }
        loadNext();
      };
      img.onerror = () => {
        if (!cancelled) loadNext();
      };
    };

    for (let i = 0; i < Math.min(concurrency, total); i++) {
      loadNext();
    }

    return () => {
      cancelled = true;
    };
  }, [reducedMotion]);

  // Resize canvas to match viewport DPR
  useEffect(() => {
    if (reducedMotion) return;
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      renderFrame(currentFrameRef.current);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [reducedMotion]);

  // GSAP ScrollTrigger scrubbing the image sequence & synchronized story beats
  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const frameState = { frame: SCRUB_START_FRAME };

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=280%",
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const nextFrame = Math.round(
            SCRUB_START_FRAME + progress * (SCRUB_END_FRAME - SCRUB_START_FRAME)
          );
          frameState.frame = nextFrame;
          currentFrameRef.current = nextFrame;
          renderFrame(nextFrame);

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${progress})`;
          }

          // Update active editorial beat
          const nextBeat = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
          setActiveBeat((prev) => (prev === nextBeat ? prev : nextBeat));

          // Smooth opacity + subtle drift per beat
          beatRefs.current.forEach((el, idx) => {
            if (!el) return;
            let op = 0;
            let ty = 18;
            if (idx === 0) {
              if (progress < 0.25) {
                op = 1;
                ty = 0;
              } else if (progress < 0.36) {
                const t = (progress - 0.25) / 0.11;
                op = 1 - t;
                ty = -t * 16;
              }
            } else if (idx === 1) {
              if (progress >= 0.31 && progress < 0.41) {
                const t = (progress - 0.31) / 0.1;
                op = t;
                ty = (1 - t) * 18;
              } else if (progress >= 0.41 && progress < 0.62) {
                op = 1;
                ty = 0;
              } else if (progress >= 0.62 && progress < 0.72) {
                const t = (progress - 0.62) / 0.1;
                op = 1 - t;
                ty = -t * 16;
              }
            } else if (idx === 2) {
              if (progress >= 0.67 && progress < 0.77) {
                const t = (progress - 0.67) / 0.1;
                op = t;
                ty = (1 - t) * 18;
              } else if (progress >= 0.77) {
                op = 1;
                ty = 0;
              }
            }
            el.style.opacity = op.toFixed(3);
            el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
          });
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section
        id="unveiling"
        className="relative flex min-h-[80vh] w-full items-center overflow-hidden bg-[#1D1511] py-24 text-[#F8F5EF]"
      >
        <img
          src={HERO_FRAME_PATH}
          alt="Abhusan diamond pendant reveal"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-[#E8D5A7]">
            The Unveiling
          </p>
          <h2 className="font-serif text-5xl font-light sm:text-6xl">
            Cast in eternal brilliance.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base font-light text-[#F8F5EF]/80">
            {STORY_BEATS[2].body}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="unveiling"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#F1ECE1]"
    >
      {/* Fullscreen hi-DPI Canvas displaying the 240-frame reveal */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-label="Interactive scroll reveal of the Abhusan Noor pear diamond pendant emerging through champagne silk"
      />

      {/* Refined editorial scrims so copy remains poetic & crisp on both bright silk and moody fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1511]/62 via-transparent to-[#1D1511]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1D1511]/55 via-transparent to-transparent"
      />

      {/* Top Subtle Chapter Label */}
      <div className="pointer-events-none absolute top-24 left-6 right-6 z-10 mx-auto flex max-w-[1440px] items-center justify-between sm:px-4 lg:px-8">
        <div className="inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-[#F8F5EF]/85">
          <span className="h-[5px] w-[5px] rotate-45 bg-[#E8D5A7]" />
          <span>The Unveiling</span>
        </div>
        <div className="font-display text-xs tracking-[0.28em] text-[#E8D5A7]">
          {STORY_BEATS[activeBeat].roman} / III
        </div>
      </div>

      {/* Synchronized Narrative Beats */}
      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1440px] items-end px-6 pb-20 sm:px-10 md:pb-24 lg:px-14">
        <div className="relative h-56 w-full max-w-xl sm:h-52">
          {STORY_BEATS.map((beat, idx) => (
            <div
              key={beat.roman}
              ref={(el) => {
                beatRefs.current[idx] = el;
              }}
              style={{
                opacity: idx === 0 ? 1 : 0,
                transform: idx === 0 ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
              }}
              className="absolute inset-0 flex flex-col justify-end transition-none will-change-transform"
            >
              <span className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-[#E8D5A7]">
                {beat.roman} — {beat.eyebrow}
              </span>
              <h2 className="font-serif text-[clamp(2.4rem,4.8vw,4.2rem)] font-light leading-[1.04] text-[#FFFFFF]">
                {beat.headline}
              </h2>
              <p className="mt-4 max-w-md font-sans text-sm font-light leading-relaxed text-[#F8F5EF]/85 sm:text-[15px]">
                {beat.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Scroll Sequence Progress Rail */}
      <div className="pointer-events-none absolute right-6 bottom-9 left-6 z-10 mx-auto max-w-[1440px] sm:px-4 lg:px-8">
        <div className="flex items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#F8F5EF]/70">
            Silk
          </span>
          <div className="relative h-[1px] flex-1 overflow-hidden bg-[#F8F5EF]/25">
            <div
              ref={progressBarRef}
              className="absolute inset-0 origin-left bg-gradient-to-r from-[#D6B77A] via-[#F3E4BF] to-[#D6B77A]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#E8D5A7]">
            Eternity
          </span>
        </div>
      </div>
    </section>
  );
}
