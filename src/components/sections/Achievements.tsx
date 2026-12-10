import { ArrowUpRight } from "lucide-react";
import { achievementsData } from "@/data/achievements";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FourPointSparkle } from "@/components/decorative/Sparkle";

export function Achievements() {
  if (achievementsData.length === 0) {
    return null;
  }

  return (
    <section
      id="achievements"
      className="relative scroll-mt-20 py-12 sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="05 / MILESTONES"
          titleLead="Little wins,"
          titleAccent="big learnings."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {achievementsData.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="glass-card glass-card-hover relative flex h-full flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium tracking-[0.14em] text-[#6B5285] uppercase">
                      {item.organization}
                    </span>
                    <FourPointSparkle
                      size={16}
                      className="text-[#9678BE]"
                    />
                  </div>
                  <h3 className="font-playfair mt-3 text-xl font-medium text-[#242129]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#534D59]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#302839]/12 pt-4 text-xs">
                  <span className="text-[#5F5768]">{item.date}</span>
                  {item.verificationUrl ? (
                    <a
                      href={item.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[#302839] hover:text-[#6B5285]"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
