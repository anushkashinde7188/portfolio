"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { educationData } from "@/data/education";
import { experienceData } from "@/data/experience";
import { curatedPhotos } from "@/data/photos";
import { useViewportEager } from "@/hooks/useViewportEager";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { useLightbox } from "@/components/ui/PhotoLightbox";
import { FourPointSparkle } from "@/components/decorative/Sparkle";

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isEager = useViewportEager(sectionRef, ["#journey"]);
  const prefersReduced = useReducedMotion();
  const { openPhoto } = useLightbox();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const journeyPhoto = curatedPhotos.journeyPortrait;

  return (
    <section ref={sectionRef} id="journey" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left Sticky Editorial Intro + Journey Portrait */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHeading
              eyebrow="04 / MY JOURNEY"
              titleLead="My journey"
              titleAccent="so far."
              subtitle="Hands-on internships in AI and full-stack development alongside my academic path in computer applications."
            />

            <Reveal delay={0.14} className="mt-8 max-w-[290px]">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-full bg-[#DEF0F7]/70 blur-2xl"
                />
                <div className="relative rounded-t-full rounded-b-[1.75rem] border border-[#302839]/25 bg-white/30 p-2.5 backdrop-blur-sm">
                  <FourPointSparkle
                    size={20}
                    className="animate-slow-float pointer-events-none absolute -top-2 -right-2 z-20 text-[#302839]"
                  />
                  <button
                    type="button"
                    onClick={() => openPhoto(journeyPhoto)}
                    aria-label={`Preview ${journeyPhoto.alt}`}
                    className="group relative block aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-[1.35rem] bg-[#EFEAE6]"
                  >
                    <Image
                      src={journeyPhoto.src}
                      alt={journeyPhoto.alt}
                      fill
                      loading={isEager ? "eager" : "lazy"}
                      sizes="(max-width: 1024px) 70vw, 290px"
                      style={{ objectPosition: journeyPhoto.objectPosition }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Vertical Editorial Timeline */}
          <div ref={containerRef} className="relative space-y-6">
            {/* Static track */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[9px] w-px bg-[#302839]/12"
            />
            {/* Scroll-driven animated progress line */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReduced
                  ? { scaleY: 1 }
                  : { scaleY: lineScaleY, originY: 0 }
              }
              className="absolute top-6 bottom-6 left-[9px] w-px bg-gradient-to-b from-[#AA91CE] via-[#806899] to-[#DEF0F7]"
            />

            {experienceData.map((exp, idx) => (
              <TimelineItem
                key={exp.id}
                index={idx}
                badge={exp.type}
                title={exp.role}
                subtitle={exp.organization}
                period={exp.period}
                description={exp.highlights.join(" ")}
                markerBg="bg-[#F3DDE6]"
                isPlaceholderMeta={exp.isPlaceholderMeta}
              />
            ))}

            {educationData.map((edu, idx) => (
              <TimelineItem
                key={edu.id}
                index={experienceData.length + idx}
                badge={`Education · ${edu.shortCode}`}
                title={edu.degree}
                subtitle={edu.institution}
                period={edu.period}
                description={edu.focus}
                markerBg={idx % 2 === 0 ? "bg-[#E9DFF8]" : "bg-[#DEF0F7]"}
                isPlaceholderMeta={edu.isPlaceholderMeta}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
