import { Reveal } from "@/components/animations/Reveal";

interface TimelineItemProps {
  badge: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  markerBg: string;
  isPlaceholderMeta?: boolean;
  index: number;
}

export function TimelineItem({
  badge,
  title,
  subtitle,
  period,
  description,
  markerBg,
  isPlaceholderMeta,
  index,
}: TimelineItemProps) {
  return (
    <Reveal delay={index * 0.08} className="relative pl-10 sm:pl-14">
      {/* Pastel circular marker */}
      <span
        aria-hidden="true"
        className={`absolute top-6 left-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white shadow-xs ${markerBg}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#302839]" />
      </span>

      <article className="glass-card glass-card-hover p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[#E9DFF8]/80 px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-[#302839] uppercase">
            {badge}
          </span>
          <span className="text-xs font-medium text-[#827986]">{period}</span>
        </div>

        <h3 className="font-playfair mt-3.5 text-xl font-medium text-[#292929] sm:text-2xl">
          {title}
        </h3>
        <p
          className={`mt-1 text-sm font-medium ${
            isPlaceholderMeta ? "italic text-[#827986]" : "text-[#806899]"
          }`}
        >
          {subtitle}
        </p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-[#625D67]">
          {description}
        </p>
      </article>
    </Reveal>
  );
}
