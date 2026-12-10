"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { heroExpertiseCards, profileData } from "@/data/profile";
import { HeroReveal } from "@/components/animations/Reveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { ExpertiseCard } from "@/components/ui/ExpertiseCard";

interface HeroProps {
  portraitSrc: string | null;
  resumePath: string | null;
}

export function Hero({ portraitSrc, resumePath }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-center pt-[4.75rem] pb-8 sm:pt-24 sm:pb-10 lg:min-h-[min(100svh,860px)] lg:pt-22 lg:pb-10"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Two-column editorial hero */}
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 xl:gap-12">
          {/* Left Column */}
          <div className="max-w-2xl">
            <HeroReveal immediate>
              <p className="mb-2 text-xs font-medium tracking-[0.2em] text-[#5F5768] uppercase sm:mb-3">
                {profileData.eyebrow}
              </p>

              <h1 className="font-playfair text-[clamp(2.2rem,5.4vw,5.25rem)] leading-[1.04] font-medium tracking-[-0.025em] text-[#242129]">
                {profileData.name}.
              </h1>

              <p className="mt-2 font-playfair text-[clamp(1.2rem,2.3vw,2.1rem)] leading-[1.24] font-normal text-[#302839] sm:mt-3">
                {profileData.taglinePrefix}{" "}
                <span className="font-cormorant text-[1.12em] italic font-semibold text-[#725596]">
                  {profileData.taglineAccent}
                </span>
                {profileData.taglineSuffix}
              </p>

              <p className="mt-2 text-sm font-medium tracking-[0.03em] text-[#6B5285] sm:mt-2.5 sm:text-[0.95rem]">
                {profileData.designation}
              </p>

              <p className="mt-2.5 max-w-xl text-[0.95rem] leading-[1.6] text-[#534D59] sm:mt-3.5 sm:text-[1.06rem] sm:leading-[1.68]">
                {profileData.heroBio}
              </p>
            </HeroReveal>

            {/* CTA Buttons */}
            <HeroReveal immediate>
              <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3.5">
                <MagneticButton>
                  <a
                    href="#projects"
                    className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#302839] px-4 py-2.5 text-[13.5px] font-medium text-white shadow-[0_10px_25px_rgba(48,40,57,0.16)] transition-colors duration-300 hover:bg-[#242129] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
                  >
                    <span>Explore My Work</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </MagneticButton>

                {resumePath ? (
                  <a
                    href={resumePath}
                    download="Anushka_Shinde_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#302839]/30 bg-white/60 px-4 py-2.5 text-[13.5px] font-medium text-[#242129] transition-all duration-300 hover:border-[#302839]/60 hover:bg-white/90 sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <span>Download Résumé</span>
                    <ArrowDown
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}
              </div>
            </HeroReveal>

            {/* Availability indicator */}
            {profileData.available ? (
              <HeroReveal immediate>
                <div className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/65 px-3 py-1.5 text-xs font-medium text-[#242129] sm:mt-4 sm:text-[0.8125rem]">
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-65 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
                  </span>
                  <span>{profileData.availabilityText}</span>
                </div>
              </HeroReveal>
            ) : null}
          </div>

          {/* Right Column: Oval Portrait + Orbital Ring + Decorative Stars */}
          <div className="flex items-center justify-center lg:justify-end">
            <PortraitFrame
              portraitSrc={portraitSrc}
              alt={`${profileData.name} — ${profileData.designation}`}
            />
          </div>
        </div>

        {/* Three Horizontal Translucent Expertise Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {heroExpertiseCards.map((card, index) => (
            <HeroReveal key={card.id} delay={0.04 * index} className="h-full">
              <ExpertiseCard item={card} />
            </HeroReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
