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
    <Reveal delay={index * 0.05} className="relative pl-8 sm:pl-14">
      {/* Pastel circular marker */}
      <span
        aria-hidden="true"
        className={`absolute top-5 left-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white shadow-xs sm:top-6 ${markerBg}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#302839]" />
      </span>

      <article className="glass-card glass-card-hover p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[#E9DFF8]/90 px-3 py-1 text-xs font-medium tracking-[0.1em] text-[#302839] uppercase">
            {badge}
          </span>
          <span className="text-xs font-medium text-[#5F5768]">{period}</span>
        </div>

        <h3 className="font-playfair mt-3 text-xl font-medium text-[#242129] sm:text-2xl">
          {title}
        </h3>
        <p
          className={`mt-1 text-sm font-medium ${
            isPlaceholderMeta ? "italic text-[#5F5768]" : "text-[#6B5285]"
          }`}
        >
          {subtitle}
        </p>
        <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[#534D59]">
          {description}
        </p>
      </article>
    </Reveal>
  );
}
