import { skillCategories, skillMarqueeItems } from "@/data/skills";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCard } from "@/components/ui/SkillCard";
import { FourPointSparkle } from "@/components/decorative/Sparkle";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-20 py-12 sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="03 / MY EXPERTISE"
          titleLead="My creative"
          titleAccent="toolkit."
          subtitle="The technologies and tools I use to bring ideas to life."
        />

        {/* Pastel Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 lg:mt-12 lg:grid-cols-12 lg:gap-6">
          {skillCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 0.03}
              className={
                category.span === "wide" ? "lg:col-span-7" : "lg:col-span-5"
              }
            >
              <SkillCard category={category} />
            </Reveal>
          ))}
        </div>

        {/* Subtle Slow-Moving Technology Marquee */}
        <div className="mt-8 overflow-hidden rounded-full border border-white/85 bg-white/55 py-3 sm:mt-10">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...skillMarqueeItems, ...skillMarqueeItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#534D59] uppercase"
              >
                <FourPointSparkle size={10} className="text-[#9678BE]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
