"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { profileData } from "@/data/profile";
import { curatedPhotos } from "@/data/photos";
import { useViewportEager } from "@/hooks/useViewportEager";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLightbox } from "@/components/ui/PhotoLightbox";
import { EightPointStar, FourPointSparkle } from "@/components/decorative/Sparkle";
import { OrbitalAccentLine } from "@/components/decorative/OrbitalFrame";

export function About() {
  const { about } = profileData;
  const { openPhoto } = useLightbox();
  const prefersReduced = useReducedMotion();
  const collageRef = useRef<HTMLDivElement>(null);
  const isEager = useViewportEager(collageRef, ["#about"]);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 10, y: ny * 10 });
  };

  const primaryPhoto = curatedPhotos.aboutGoldenHour;
  const secondaryPhoto = curatedPhotos.aboutTraditional;

  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left Column: Overlapping Two-Photo Editorial Collage */}
          <div
            ref={collageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setParallax({ x: 0, y: 0 })}
            className="relative mx-auto w-full max-w-[440px] pb-12 sm:pb-14 lg:mx-0"
          >
            {/* Soft pastel ambient glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-8 h-48 w-48 rounded-full bg-[#E9DFF8]/80 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 -bottom-6 h-48 w-48 rounded-full bg-[#F3DDE6]/75 blur-3xl"
            />

            {/* Handwritten annotation & sparkle */}
            <div className="relative z-10 mb-4 flex items-center justify-between px-2">
              <span className="font-cormorant text-lg italic text-[#806899]">
                curiosity &amp; craft
              </span>
              <FourPointSparkle size={18} className="text-[#AA91CE]" />
            </div>

            {/* Primary Arch-Shaped Portrait Frame with Thin Orbital Outline */}
            <motion.div
              initial={
                prefersReduced || isEager
                  ? false
                  : { opacity: 0, clipPath: "inset(16% 0% 16% 0% round 9999px 9999px 2rem 2rem)" }
              }
              whileInView={{
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0% round 9999px 9999px 2rem 2rem)",
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              animate={prefersReduced ? undefined : { x: parallax.x * 0.45, y: parallax.y * 0.45 }}
              className="relative z-10 w-[80%] sm:w-[78%]"
            >
              <div className="rounded-t-full rounded-b-[2rem] border border-[#302839]/25 p-2.5 sm:p-3">
                <button
                  type="button"
                  onClick={() => openPhoto(primaryPhoto)}
                  aria-label={`Preview ${primaryPhoto.alt}`}
                  className="group relative block aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-[1.6rem] bg-[#EFEAE6] shadow-[0_18px_40px_rgba(48,40,57,0.08)]"
                >
                  <Image
                    src={primaryPhoto.src}
                    alt={primaryPhoto.alt}
                    fill
                    loading={isEager ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 75vw, 340px"
                    style={{ objectPosition: primaryPhoto.objectPosition }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </button>
              </div>
              <EightPointStar
                size={22}
                className="animate-slow-float pointer-events-none absolute -top-2 -left-2 text-[#292929]/85"
              />
            </motion.div>

            {/* Secondary Overlapping Tilted Polaroid Frame */}
            <motion.div
              initial={prefersReduced || isEager ? false : { opacity: 0, y: 24, rotate: 5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              animate={
                prefersReduced
                  ? undefined
                  : { x: -parallax.x * 0.75, y: -parallax.y * 0.75 }
              }
              className="absolute right-0 bottom-0 z-20 w-[52%] sm:w-[49%]"
            >
              <button
                type="button"
                onClick={() => openPhoto(secondaryPhoto)}
                aria-label={`Preview ${secondaryPhoto.alt}`}
                className="group block w-full rounded-[1.35rem] border border-white/85 bg-white/80 p-2.5 pb-5 shadow-[0_20px_44px_rgba(128,104,153,0.16)] backdrop-blur-md transition-transform duration-500 ease-out hover:rotate-0 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[0.95rem] bg-[#F3DDE6]/50">
                  <Image
                    src={secondaryPhoto.src}
                    alt={secondaryPhoto.alt}
                    fill
                    loading={isEager ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 45vw, 220px"
                    style={{ objectPosition: secondaryPhoto.objectPosition }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <span className="font-cormorant mt-2.5 block text-right text-sm italic text-[#806899]">
                  {secondaryPhoto.label}
                </span>
              </button>
            </motion.div>

            <OrbitalAccentLine className="pointer-events-none absolute -bottom-1 left-2 z-0 h-12 w-56 text-[#806899]/40" />
          </div>

          {/* Right Column: Editorial Narrative */}
          <div>
            <SectionHeading
              eyebrow={about.eyebrow}
              titleLead={about.headingLead}
              titleAccent={about.headingAccent}
            />

            <div className="mt-7 space-y-5">
              {about.paragraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={0.08 * (idx + 1)}>
                  <p className="text-[1.02rem] leading-[1.78] text-[#625D67] sm:text-[1.08rem]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Verified Editorial Highlights */}
            <Reveal delay={0.28}>
              <div className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {about.highlights.map((item) => (
                  <div key={item.label} className="glass-card px-4 py-4">
                    <p className="text-[0.7rem] font-medium tracking-[0.18em] text-[#827986] uppercase">
                      {item.label}
                    </p>
                    <p className="font-cormorant mt-1 text-xl font-semibold text-[#302839]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
