import { BrainCircuit, Code2, Sparkles } from "lucide-react";
import { SURFACE_STYLES } from "@/lib/surfaces";
import type { ExpertiseCardItem } from "@/types/portfolio";

const ICON_MAP = {
  brain: BrainCircuit,
  sparkles: Sparkles,
  code: Code2,
} as const;

export function ExpertiseCard({ item }: { item: ExpertiseCardItem }) {
  const Icon = ICON_MAP[item.icon];
  const surface = SURFACE_STYLES[item.surface];

  return (
    <article className="glass-card glass-card-hover flex h-full flex-col justify-between p-4 sm:p-5">
      <div className="flex items-start gap-3.5">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${surface.iconBg} border border-white/80 text-[#302839]`}
        >
          <Icon className="h-[18px] w-[18px]" strokeWidth={1.65} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="font-dm text-[0.95rem] font-semibold tracking-[-0.01em] text-[#292929]">
            {item.title}
          </h3>
          <p className="mt-1 text-[0.8125rem] leading-[1.45] text-[#625D67]">
            {item.description}
          </p>
        </div>
      </div>
    </article>
  );
}
