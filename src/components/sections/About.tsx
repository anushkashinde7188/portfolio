"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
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

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const primaryX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const primaryY = useSpring(rawY, { stiffness: 120, damping: 20 });
  const secondaryRawX = useMotionValue(0);
  const secondaryRawY = useMotionValue(0);
  const secondaryX = useSpring(secondaryRawX, { stiffness: 120, damping: 20 });
  const secondaryY = useSpring(secondaryRawY, { stiffness: 120, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 4.5);
    rawY.set(ny * 4.5);
    secondaryRawX.set(-nx * 7.5);
    secondaryRawY.set(-ny * 7.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    secondaryRawX.set(0);
    secondaryRawY.set(0);
  };

  const primaryPhoto = curatedPhotos.aboutGoldenHour;
  const secondaryPhoto = curatedPhotos.aboutTraditional;

  return (
    <section
      id="about"
      className="relative scroll-mt-20 py-12 sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left Column: Overlapping Two-Photo Editorial Collage */}
          <div
            ref={collageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative mx-auto w-full max-w-[330px] pb-10 sm:max-w-[420px] sm:pb-14 lg:mx-0"
          >
            {/* Soft pastel ambient glows (pure radial gradients, zero blur-3xl GPU cost) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-8 h-52 w-52 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(233,223,248,0.85) 0%, transparent 70%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 -bottom-6 h-52 w-52 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(243,221,230,0.8) 0%, transparent 70%)",
              }}
            />

            {/* Handwritten annotation & sparkle */}
            <div className="relative z-10 mb-3 flex items-center justify-between px-2 sm:mb-4">
              <span className="font-cormorant text-lg italic text-[#6B5285]">
                curiosity &amp; craft
              </span>
              <FourPointSparkle size={18} className="text-[#9678BE]" />
            </div>

            {/* Primary Arch-Shaped Portrait Frame */}
            <motion.div
              initial={prefersReduced || isEager ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-[78%]"
            >
              <motion.div
                style={prefersReduced ? undefined : { x: primaryX, y: primaryY }}
              >
                <div className="rounded-t-full rounded-b-[2rem] border border-[#302839]/25 p-2 sm:p-3">
                  <button
                    type="button"
                    onClick={() => openPhoto(primaryPhoto)}
                    aria-label={`Preview ${primaryPhoto.alt}`}
                    className="group relative block aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-[1.5rem] bg-[#EFEAE6] shadow-[0_18px_40px_rgba(48,40,57,0.08)]"
                  >
                    <Image
                      src={primaryPhoto.src}
                      alt={primaryPhoto.alt}
                      fill
                      loading={isEager ? "eager" : "lazy"}
                      sizes="(max-width: 640px) 260px, 330px"
                      style={{ objectPosition: primaryPhoto.objectPosition }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </button>
                </div>
                <EightPointStar
                  size={22}
                  className="animate-slow-float pointer-events-none absolute -top-2 -left-2 text-[#242129]/85"
                />
              </motion.div>
            </motion.div>

            {/* Secondary Overlapping Tilted Polaroid Frame */}
            <motion.div
              initial={
                prefersReduced || isEager
                  ? false
                  : { opacity: 0, y: 16, rotate: 4 }
              }
              whileInView={{ opacity: 1, y: 0, rotate: 3 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 bottom-0 z-20 w-[48%] sm:w-[49%]"
            >
              <motion.div
                style={
                  prefersReduced ? undefined : { x: secondaryX, y: secondaryY }
                }
              >
                <button
                  type="button"
                  onClick={() => openPhoto(secondaryPhoto)}
                  aria-label={`Preview ${secondaryPhoto.alt}`}
                  className="group block w-full rounded-[1.25rem] border border-white/90 bg-white/90 p-2 pb-3.5 shadow-[0_20px_44px_rgba(128,104,153,0.16)] transition-transform duration-500 ease-out hover:rotate-0 hover:-translate-y-1 sm:rounded-[1.35rem] sm:p-2.5 sm:pb-5"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[0.85rem] bg-[#F3DDE6]/50 sm:rounded-[0.95rem]">
                    <Image
                      src={secondaryPhoto.src}
                      alt={secondaryPhoto.alt}
                      fill
                      loading={isEager ? "eager" : "lazy"}
                      sizes="(max-width: 640px) 160px, 210px"
                      style={{ objectPosition: secondaryPhoto.objectPosition }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <span className="font-cormorant mt-2 block text-right text-sm italic text-[#6B5285]">
                    {secondaryPhoto.label}
                  </span>
                </button>
              </motion.div>
            </motion.div>

            <OrbitalAccentLine className="pointer-events-none absolute -bottom-1 left-2 z-0 h-12 w-56 text-[#6B5285]/40" />
          </div>

          {/* Right Column: Editorial Narrative */}
          <div>
            <SectionHeading
              eyebrow={about.eyebrow}
              titleLead={about.headingLead}
              titleAccent={about.headingAccent}
            />

            <div className="mt-5 space-y-4 sm:mt-7 sm:space-y-5">
              {about.paragraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={0.05 * idx}>
                  <p className="text-[0.98rem] leading-[1.72] text-[#534D59] sm:text-[1.06rem] sm:leading-[1.76]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Verified Editorial Highlights */}
            <Reveal delay={0.12}>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-3.5">
                {about.highlights.map((item) => (
                  <div key={item.label} className="glass-card px-4 py-3.5 sm:py-4">
                    <p className="text-xs font-medium tracking-[0.16em] text-[#5F5768] uppercase">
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
