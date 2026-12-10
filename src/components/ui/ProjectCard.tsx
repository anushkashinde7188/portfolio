"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/decorative/SocialIcons";
import { motion, useReducedMotion } from "motion/react";
import { useViewportEager } from "@/hooks/useViewportEager";
import { SURFACE_STYLES } from "@/lib/surfaces";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const isEager = useViewportEager(cardRef, ["#projects"]);
  const surface = SURFACE_STYLES[project.surface];
  const isIllustration = project.imagePath.toLowerCase().endsWith(".svg");

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const card = cardRef.current;
    const spot = spotlightRef.current;
    if (!card || !spot) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    spot.style.background = `radial-gradient(360px circle at ${x}% ${y}%, rgba(255,255,255,0.48), transparent 70%)`;
    spot.style.opacity = "1";
  };

  const handlePointerLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  const spanClass =
    project.size === "large"
      ? "lg:col-span-7"
      : project.size === "medium"
        ? "lg:col-span-5"
        : "lg:col-span-12";

  const imageSizes =
    project.size === "large"
      ? "(max-width: 1024px) calc(100vw - 2.5rem), 55vw"
      : project.size === "medium"
        ? "(max-width: 1024px) calc(100vw - 2.5rem), 38vw"
        : "(max-width: 1024px) calc(100vw - 2.5rem), 45vw";

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReduced || isEager ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.45,
        delay: isEager ? 0 : Math.min(index * 0.05, 0.12),
        ease: [0.22, 1, 0.36, 1],
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border ${surface.border} ${surface.bg} p-4 sm:rounded-[1.75rem] sm:p-6 lg:p-7 md:backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(48,40,57,0.075)] ${spanClass}`}
    >
      {/* Subtle cursor-following spotlight (desktop mouse only, zero React re-render) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />

      <div
        className={`relative z-10 grid gap-4 sm:gap-5 ${
          project.size === "wide"
            ? "lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-7"
            : "grid-cols-1"
        }`}
      >
        {/* Visual Preview */}
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`View ${project.title} details`}
          className={`flex flex-col overflow-hidden rounded-2xl border border-white/85 bg-white/75 ${
            project.size === "wide" ? "lg:order-2" : ""
          }`}
        >
          {isIllustration ? (
            <div className="flex items-center justify-between border-b border-white/80 bg-white/75 px-3 py-1.5 text-xs font-medium text-[#534D59]">
              <span>Architecture Illustration</span>
              <span aria-hidden="true" className="text-[#6B5285]">
                Diagram
              </span>
            </div>
          ) : null}
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={project.imagePath}
              alt={project.imageAlt}
              fill
              loading={isEager ? "eager" : "lazy"}
              fetchPriority={isEager && index === 0 ? "high" : undefined}
              sizes={imageSizes}
              className={`${isIllustration ? "object-contain" : "object-cover"} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
            />
          </div>
        </Link>

        {/* Editorial Content */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#6B5285] uppercase">
              {project.category}
            </p>
            <h3 className="font-playfair mt-1.5 text-[1.45rem] leading-snug font-medium tracking-[-0.015em] text-[#242129] sm:mt-2 sm:text-[1.7rem]">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors hover:text-[#6B5285]"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-2.5 text-[0.94rem] leading-relaxed text-[#534D59]">
              {project.summary}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/85 bg-white/75 px-2.5 py-1 text-xs font-medium text-[#302839]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#302839]/12 pt-4">
            <Link
              href={`/projects/${project.slug}`}
              className="group/btn inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[#242129] transition-colors hover:bg-white hover:text-[#6B5285]"
            >
              <span>View Project</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            {(project.githubUrl || project.liveUrl) ? (
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#302839]/25 bg-white/75 px-3.5 py-2 text-xs font-medium text-[#242129] transition hover:bg-white"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                ) : null}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#302839] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#242129]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
