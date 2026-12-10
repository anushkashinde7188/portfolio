"use client";

import { useRef, useState } from "react";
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
  const isEager = useViewportEager(cardRef, ["#projects"]);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const surface = SURFACE_STYLES[project.surface];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const spanClass =
    project.size === "large"
      ? "lg:col-span-7"
      : project.size === "medium"
        ? "lg:col-span-5"
        : "lg:col-span-12";

  const imageSizes =
    project.size === "large"
      ? "(max-width: 1024px) calc(100vw - 4rem), 55vw"
      : project.size === "medium"
        ? "(max-width: 1024px) calc(100vw - 4rem), 38vw"
        : "(max-width: 1024px) calc(100vw - 4rem), 45vw";

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReduced || isEager ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay: isEager ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border ${surface.border} ${surface.bg} p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(48,40,57,0.075)] sm:p-8 ${spanClass}`}
    >
      {/* Subtle cursor-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.48), transparent 70%)`,
        }}
      />

      <div
        className={`relative z-10 grid gap-6 ${
          project.size === "wide"
            ? "lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
            : "grid-cols-1"
        }`}
      >
        {/* Visual Preview with Masked Reveal & Gentle Zoom */}
        <Link
          href={`/projects/${project.slug}`}
          className={`relative block overflow-hidden rounded-2xl border border-white/75 bg-white/55 ${
            project.size === "wide" ? "aspect-[16/10] lg:order-2" : "aspect-[16/10]"
          }`}
        >
          <Image
            src={project.imagePath}
            alt={project.imageAlt}
            fill
            loading={isEager ? "eager" : "lazy"}
            fetchPriority={isEager && index === 0 ? "high" : undefined}
            sizes={imageSizes}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          {project.isPlaceholder ? (
            <span className="absolute top-3 left-3 rounded-full border border-white/80 bg-white/80 px-3 py-1 text-[11px] font-medium tracking-wide text-[#625D67] backdrop-blur-sm">
              Development Placeholder
            </span>
          ) : null}
        </Link>

        {/* Editorial Content */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#806899] uppercase">
              {project.category}
            </p>
            <h3 className="font-playfair mt-2 text-2xl font-medium tracking-[-0.015em] text-[#292929] sm:text-[1.75rem]">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors hover:text-[#806899]"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-[#625D67]">
              {project.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/80 bg-white/60 px-3 py-1 text-xs font-medium text-[#302839]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#302839]/10 pt-5">
            <Link
              href={`/projects/${project.slug}`}
              className="group/btn inline-flex items-center gap-1.5 text-sm font-medium text-[#302839] transition-colors hover:text-[#806899]"
            >
              <span>View Project</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <div className="flex items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#302839]/20 bg-white/50 px-3 py-1.5 text-xs font-medium text-[#292929] transition hover:bg-white/85"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#302839]/20 bg-white/50 px-3 py-1.5 text-xs font-medium text-[#292929] transition hover:bg-white/85"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
