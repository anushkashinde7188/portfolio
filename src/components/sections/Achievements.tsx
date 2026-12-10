import { ArrowUpRight } from "lucide-react";
import { achievementsData } from "@/data/achievements";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FourPointSparkle } from "@/components/decorative/Sparkle";

export function Achievements() {
  // Strictly hide this section if no verified achievements/certifications exist yet
  if (achievementsData.length === 0) {
    return null;
  }

  return (
    <section id="achievements" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="05 / MILESTONES"
          titleLead="Little wins,"
          titleAccent="big learnings."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievementsData.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <article className="glass-card glass-card-hover relative flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium tracking-[0.14em] text-[#806899] uppercase">
                      {item.organization}
                    </span>
                    <FourPointSparkle
                      size={16}
                      className="text-[#AA91CE]"
                    />
                  </div>
                  <h3 className="font-playfair mt-3 text-xl font-medium text-[#292929]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#625D67]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#302839]/10 pt-4 text-xs">
                  <span className="text-[#827986]">{item.date}</span>
                  {item.verificationUrl ? (
                    <a
                      href={item.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#302839] hover:text-[#806899]"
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
