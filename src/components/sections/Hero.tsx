"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { heroExpertiseCards, profileData } from "@/data/profile";
import { HeroReveal } from "@/components/animations/Reveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { ExpertiseCard } from "@/components/ui/ExpertiseCard";

interface HeroProps {
  portraitSrc: string | null;
  resumeAvailable: boolean;
}

export function Hero({ portraitSrc, resumeAvailable }: HeroProps) {
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!resumeAvailable) {
      e.preventDefault();
      setResumeNotice((prev) => !prev);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[min(100svh,900px)] flex-col justify-center pt-20 pb-10 sm:pt-24 lg:pt-22 lg:pb-10"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Two-column editorial hero matching visual reference */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 xl:gap-12">
          {/* Left Column */}
          <div className="max-w-2xl">
            <HeroReveal delay={0.05}>
              <p className="mb-3 text-[0.72rem] font-medium tracking-[0.22em] text-[#827986] uppercase sm:text-xs">
                {profileData.eyebrow}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.12}>
              <h1 className="font-playfair text-[clamp(2.85rem,5.5vw,5.4rem)] leading-[1.03] font-medium tracking-[-0.025em] text-[#292929]">
                {profileData.name}.
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <p className="mt-3 font-playfair text-[clamp(1.35rem,2.3vw,2.15rem)] leading-[1.24] font-normal text-[#302839]">
                {profileData.taglinePrefix}{" "}
                <span className="font-cormorant text-[1.12em] italic font-medium text-[#AA91CE]">
                  {profileData.taglineAccent}
                </span>
                {profileData.taglineSuffix}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.26}>
              <p className="mt-2.5 text-sm font-medium tracking-[0.04em] text-[#806899] sm:text-[0.95rem]">
                {profileData.designation}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.32}>
              <p className="mt-3.5 max-w-xl text-[0.98rem] leading-[1.68] text-[#625D67] sm:text-[1.06rem]">
                {profileData.heroBio}
              </p>
            </HeroReveal>

            {/* CTA Buttons */}
            <HeroReveal delay={0.38}>
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <MagneticButton>
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#302839] px-6 py-3 text-sm font-medium text-white shadow-[0_10px_25px_rgba(48,40,57,0.16)] transition-all duration-300 hover:bg-[#292929]"
                  >
                    <span>Explore My Work</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </MagneticButton>

                <a
                  href={profileData.resumePath}
                  download={resumeAvailable ? "Anushka_Shinde_Resume.pdf" : undefined}
                  onClick={handleResumeClick}
                  className="group inline-flex items-center gap-2 rounded-full border border-[#302839]/30 bg-white/25 px-5 py-3 text-sm font-medium text-[#292929] backdrop-blur-sm transition-all duration-300 hover:border-[#302839]/60 hover:bg-white/60"
                >
                  <span>Download Résumé</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              {resumeNotice ? (
                <p
                  role="status"
                  className="mt-3 inline-block rounded-xl border border-white/75 bg-white/60 px-3.5 py-2 text-xs text-[#625D67] backdrop-blur-sm"
                >
                  Résumé PDF not added yet — place your file at{" "}
                  <code className="font-mono text-[#302839]">
                    public/resume/Anushka_Shinde_Resume.pdf
                  </code>{" "}
                  to enable instant download.
                </p>
              ) : null}
            </HeroReveal>

            {/* Availability indicator */}
            {profileData.available ? (
              <HeroReveal delay={0.44}>
                <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#625D67] sm:text-[0.8125rem]">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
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
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {heroExpertiseCards.map((card, index) => (
            <HeroReveal key={card.id} delay={0.48 + index * 0.08} className="h-full">
              <ExpertiseCard item={card} />
            </HeroReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
