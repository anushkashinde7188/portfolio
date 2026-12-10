import { skillCategories, skillMarqueeItems } from "@/data/skills";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCard } from "@/components/ui/SkillCard";
import { FourPointSparkle } from "@/components/decorative/Sparkle";

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="03 / MY EXPERTISE"
          titleLead="My creative"
          titleAccent="toolkit."
          subtitle="The technologies and tools I use to bring ideas to life."
        />

        {/* Pastel Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {skillCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 0.06}
              className={
                category.span === "wide" ? "lg:col-span-7" : "lg:col-span-5"
              }
            >
              <SkillCard category={category} />
            </Reveal>
          ))}
        </div>

        {/* Subtle Slow-Moving Technology Marquee */}
        <div className="mt-10 overflow-hidden rounded-full border border-white/75 bg-white/40 py-3.5 backdrop-blur-sm">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...skillMarqueeItems, ...skillMarqueeItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#625D67] uppercase"
              >
                <FourPointSparkle size={10} className="text-[#AA91CE]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
