"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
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
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: normX * 8, y: normY * 8 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex w-full max-w-[270px] items-center justify-center sm:max-w-[315px] lg:max-w-[345px] xl:max-w-[375px]"
    >
      {/* Ambient lavender-blush glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full opacity-75 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 42% 38%, rgba(233, 223, 248, 0.9), rgba(243, 221, 230, 0.65) 55%, rgba(250, 221, 216, 0) 80%)",
        }}
      />

      {/* Thin outer orbital outline with generous gap around the portrait oval */}
      <motion.div
        initial={prefersReduced ? false : { scale: 0.97 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full rounded-full border border-[#302839]/30 p-3.5 sm:p-4 lg:p-5"
      >
        {/* Upper-left 8-point black decorative star */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="animate-slow-float pointer-events-none absolute -left-2 top-[11%] z-20 text-[#292929] sm:-left-3"
        >
          <EightPointStar size={32} className="h-7 w-7 sm:h-8 sm:w-8" />
        </motion.div>

        {/* Lower-right larger 4-point black sparkle */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="animate-slow-float pointer-events-none absolute -right-2 bottom-[10%] z-20 text-[#292929] sm:-right-3.5"
          style={{ animationDelay: "1.8s" }}
        >
          <FourPointSparkle size={42} className="h-9 w-9 sm:h-11 sm:w-11" />
        </motion.div>

        {/* Portrait oval container with masked load reveal & subtle parallax (keeps opacity: 1 so LCP is never delayed) */}
        <motion.div
          initial={
            prefersReduced
              ? false
              : { clipPath: "inset(8% 0% 8% 0% round 9999px)" }
          }
          animate={{
            clipPath: "inset(0% 0% 0% 0% round 9999px)",
            x: tilt.x,
            y: tilt.y,
          }}
          transition={{
            clipPath: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            x: { type: "spring", stiffness: 120, damping: 20 },
            y: { type: "spring", stiffness: 120, damping: 20 },
          }}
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
                sizes="(max-width: 640px) 270px, (max-width: 1024px) 315px, (max-width: 1280px) 345px, 375px"
                className="object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </button>
          ) : (
            /* Editorial non-fabricated placeholder until real portrait is placed in public/images/profile/ */
            <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
              <svg
                viewBox="0 0 240 320"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full opacity-55"
              >
                <ellipse
                  cx="120"
                  cy="160"
                  rx="88"
                  ry="126"
                  stroke="#AA91CE"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeDasharray="4 5"
                />
                <path
                  d="M52 248C72 204 168 204 188 248"
                  stroke="#806899"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <circle
                  cx="120"
                  cy="128"
                  r="34"
                  stroke="#806899"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
              </svg>
              <span className="font-cormorant relative z-10 text-6xl italic font-normal text-[#302839]/75 sm:text-7xl">
                A.
              </span>
              <p className="relative z-10 mt-3 max-w-[180px] text-[11px] leading-relaxed tracking-wide text-[#625D67]">
                Portrait Placeholder
                <span className="mt-1 block text-[10px] text-[#827986]">
                  Add photo at public/images/profile/portrait.jpg
                </span>
              </p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
