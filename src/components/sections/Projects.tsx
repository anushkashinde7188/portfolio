import { projectsData } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  const hasPlaceholders = projectsData.some((p) => p.isPlaceholder);

  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="02 / SELECTED WORK"
            titleLead="Selected"
            titleAccent="projects."
            subtitle="A collection of ideas brought to life through code, creativity and curiosity."
          />

          {hasPlaceholders ? (
            <p className="max-w-xs rounded-2xl border border-white/75 bg-white/45 px-4 py-2.5 text-xs leading-relaxed text-[#625D67] backdrop-blur-sm">
              Cards below use clearly marked development placeholders — update{" "}
              <code className="font-mono text-[#302839]">src/data/projects.ts</code>{" "}
              with verified screenshots &amp; links.
            </p>
          ) : null}
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
