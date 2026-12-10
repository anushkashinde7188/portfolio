import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/decorative/SocialIcons";
import { projectsData } from "@/data/projects";
import { SURFACE_STYLES } from "@/lib/surfaces";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found — Anushka Shinde",
    };
  }

  return {
    title: `${project.title} — Anushka Shinde`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const surface = SURFACE_STYLES[project.surface];

  return (
    <>
      <Navbar />
      <main className="relative z-10 min-h-screen pt-28 pb-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/55 px-4 py-2 text-xs font-medium text-[#302839] backdrop-blur-sm transition hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-medium tracking-[0.16em] text-[#806899] uppercase">
                {project.category}
              </span>
              {project.isPlaceholder ? (
                <span className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[11px] font-medium text-[#625D67]">
                  Development Placeholder — Replace in src/data/projects.ts
                </span>
              ) : null}
            </div>

            <h1 className="font-playfair mt-3 text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#292929]">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#625D67] sm:text-lg">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#302839] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#292929]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#302839]/25 bg-white/60 px-5 py-2.5 text-sm font-medium text-[#292929] transition hover:bg-white"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demonstration</span>
                </a>
              ) : null}
            </div>
          </header>

          {/* Visual Showcase */}
          <div
            className={`mt-10 overflow-hidden rounded-[2rem] border ${surface.border} ${surface.bg} p-4 backdrop-blur-md sm:p-6`}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/80 bg-white/60">
              <Image
                src={project.imagePath}
                alt={project.imageAlt}
                fill
                preload
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 640px) calc(100vw - 2.5rem), (max-width: 1024px) calc(100vw - 4rem), 960px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Editorial Breakdown */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="glass-card p-6 sm:p-7">
              <h2 className="font-playfair text-xl font-medium text-[#292929]">
                Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#625D67] sm:text-[0.95rem]">
                {project.details.overview}
              </p>
            </section>

            <section className="glass-card p-6 sm:p-7">
              <h2 className="font-playfair text-xl font-medium text-[#292929]">
                Technical Architecture
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#625D67] sm:text-[0.95rem]">
                {project.details.architectureSummary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-xs font-medium text-[#302839]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="glass-card p-6 sm:p-7">
              <h2 className="font-playfair text-xl font-medium text-[#292929]">
                Problem Statement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#625D67] sm:text-[0.95rem]">
                {project.details.problemStatement}
              </p>
            </section>

            <section className="glass-card p-6 sm:p-7">
              <h2 className="font-playfair text-xl font-medium text-[#292929]">
                Solution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#625D67] sm:text-[0.95rem]">
                {project.details.solution}
              </p>
            </section>

            <section className="glass-card p-6 sm:p-7">
              <h2 className="font-playfair text-xl font-medium text-[#292929]">
                Main Features
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#625D67]">
                {project.details.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AA91CE]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-card p-6 sm:p-7">
              <h2 className="font-playfair text-xl font-medium text-[#292929]">
                Challenges &amp; Learnings
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#625D67]">
                {project.details.challengesAndLearnings.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#806899]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
