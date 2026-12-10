import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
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
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projectsData[projectIndex] : undefined;

  if (!project) {
    notFound();
  }

  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];
  const surface = SURFACE_STYLES[project.surface];
  const isIllustration = project.imagePath.toLowerCase().endsWith(".svg");

  return (
    <>
      <Navbar />
      <main id="main-content" className="relative z-10 flex-1 pt-24 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#302839]/15 bg-white/80 px-4 py-2 text-sm font-medium text-[#242129] shadow-xs transition hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <header className="mt-6 sm:mt-8">
            <p className="text-xs font-medium tracking-[0.16em] text-[#6B5285] uppercase">
              {project.category}
            </p>

            <h1 className="font-playfair mt-2.5 text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#242129]">
              {project.title}
            </h1>

            <p className="mt-4 max-w-3xl text-[0.98rem] leading-relaxed text-[#534D59] sm:text-lg">
              {project.details.overview}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/85 bg-white/80 px-3 py-1 text-xs font-medium text-[#302839]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.githubUrl || project.liveUrl) ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#302839] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#242129]"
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
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#302839]/25 bg-white/80 px-5 py-2.5 text-sm font-medium text-[#242129] transition hover:bg-white"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </header>

          {/* Visual Showcase */}
          <div
            className={`mt-8 overflow-hidden rounded-[1.5rem] border ${surface.border} ${surface.bg} p-3 sm:mt-10 sm:rounded-[2rem] sm:p-6`}
          >
            <div className="overflow-hidden rounded-xl border border-white/85 bg-white/80 sm:rounded-2xl">
              {isIllustration ? (
                <div className="flex items-center justify-between border-b border-white/85 bg-white/85 px-4 py-2 text-xs font-medium text-[#534D59]">
                  <span>Conceptual Architecture Illustration</span>
                  <span className="text-[#6B5285]">{project.category}</span>
                </div>
              ) : null}
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={project.imagePath}
                  alt={project.imageAlt}
                  fill
                  preload
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) calc(100vw - 4rem), 960px"
                  className={isIllustration ? "object-contain" : "object-cover"}
                />
              </div>
            </div>
          </div>

          {/* Focused Breakdown without duplicating card summary/tags */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
            <section className="glass-card p-5 sm:p-7">
              <h2 className="font-playfair text-xl font-medium text-[#242129]">
                Problem Statement
              </h2>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[#534D59]">
                {project.details.problemStatement}
              </p>
            </section>

            <section className="glass-card p-5 sm:p-7">
              <h2 className="font-playfair text-xl font-medium text-[#242129]">
                Solution &amp; Architecture
              </h2>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[#534D59]">
                {project.details.solution}
              </p>
              <p className="mt-3 rounded-xl border border-white/85 bg-white/70 px-3.5 py-2.5 text-xs leading-relaxed font-medium text-[#302839]">
                {project.details.architectureSummary}
              </p>
            </section>

            <section className="glass-card p-5 sm:p-7">
              <h2 className="font-playfair text-xl font-medium text-[#242129]">
                Key Features
              </h2>
              <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-[#534D59]">
                {project.details.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9678BE]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-card p-5 sm:p-7">
              <h2 className="font-playfair text-xl font-medium text-[#242129]">
                Challenges &amp; Learnings
              </h2>
              <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-[#534D59]">
                {project.details.challengesAndLearnings.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6B5285]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Bottom Project Navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#302839]/12 pt-6"
          >
            <Link
              href="/#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#302839]/20 bg-white/75 px-4 py-2 text-sm font-medium text-[#242129] transition hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>

            {nextProject && nextProject.slug !== project.slug ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#302839] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#242129]"
              >
                <span>Next: {nextProject.title}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : null}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
