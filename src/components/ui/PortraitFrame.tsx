"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { curatedPhotos } from "@/data/photos";
import { useLightbox } from "@/components/ui/PhotoLightbox";
import { EightPointStar, FourPointSparkle } from "@/components/decorative/Sparkle";

interface PortraitFrameProps {
  portraitSrc: string | null;
  alt: string;
}

export function PortraitFrame({ portraitSrc, alt }: PortraitFrameProps) {
  const prefersReduced = useReducedMotion();
  const { openPhoto } = useLightbox();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tiltX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const tiltY = useSpring(rawY, { stiffness: 120, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(normX * 8);
    rawY.set(normY * 8);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex w-full max-w-[190px] items-center justify-center sm:max-w-[260px] md:max-w-[295px] lg:max-w-[345px] xl:max-w-[375px]"
    >
      {/* Ambient lavender-blush glow behind portrait (pure radial gradient, zero GPU blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-full opacity-85"
        style={{
          background:
            "radial-gradient(circle at 42% 38%, rgba(233, 223, 248, 0.85), rgba(243, 221, 230, 0.55) 48%, rgba(250, 221, 216, 0) 74%)",
        }}
      />

      {/* Thin outer orbital outline with generous gap around the portrait oval */}
      <div className="relative w-full rounded-full border border-[#302839]/30 p-2.5 sm:p-3.5 lg:p-5">
        {/* Upper-left 8-point decorative star */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="animate-slow-float pointer-events-none absolute -left-1.5 top-[10%] z-20 text-[#242129] sm:-left-3"
        >
          <EightPointStar size={32} className="h-6 w-6 sm:h-8 sm:w-8" />
        </motion.div>

        {/* Lower-right larger 4-point sparkle */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="animate-slow-float pointer-events-none absolute -right-1.5 bottom-[9%] z-20 text-[#242129] sm:-right-3.5"
          style={{ animationDelay: "1.8s" }}
        >
          <FourPointSparkle size={42} className="h-8 w-8 sm:h-11 sm:w-11" />
        </motion.div>

        {/* Portrait oval container (always opacity: 1 so LCP is never delayed) */}
        <motion.div
          style={prefersReduced ? undefined : { x: tiltX, y: tiltY }}
          className="relative aspect-[3/4] w-full overflow-hidden rounded-full bg-gradient-to-b from-[#EDE6F7] via-[#F4EAEF] to-[#EFEAE6]"
        >
          {portraitSrc ? (
            <button
              type="button"
              onClick={() =>
                openPhoto({
                  ...curatedPhotos.heroPortrait,
                  src: portraitSrc,
                  alt,
                })
              }
              aria-label={`Preview ${alt}`}
              className="group relative block h-full w-full cursor-zoom-in"
            >
              <Image
                src={portraitSrc}
                alt={alt}
                fill
                preload
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 640px) 190px, (max-width: 768px) 260px, (max-width: 1024px) 295px, (max-width: 1280px) 345px, 375px"
                className="object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </button>
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
              <span className="font-cormorant relative z-10 text-6xl italic font-normal text-[#302839]/75 sm:text-7xl">
                A.
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
