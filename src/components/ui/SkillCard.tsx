import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Layout,
  Network,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { SURFACE_STYLES } from "@/lib/surfaces";
import type { SkillCategory, SkillItem } from "@/types/portfolio";

function TechGlyph({ iconKey }: { iconKey: string }) {
  switch (iconKey) {
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 16V8l7.5 9.5M15 8v4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.3" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "typescript":
      return (
        <span className="font-dm text-[10px] font-bold tracking-tight">TS</span>
      );
    case "javascript":
      return (
        <span className="font-dm text-[10px] font-bold tracking-tight">JS</span>
      );
    case "python":
      return (
        <span className="font-dm text-[10px] font-bold tracking-tight">PY</span>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M6.5 10.5C7.6 8 9.2 7 11.5 7c3 0 3.6 2.2 5.3 2.6 1.1.3 2-.1 2.9-1.1-.9 2.5-2.5 3.5-4.8 3.5-3 0-3.6-2.2-5.3-2.6-1.1-.3-2 .1-3.1 1.1Zm-2 5.5C5.6 13.5 7.2 12.5 9.5 12.5c3 0 3.6 2.2 5.3 2.6 1.1.3 2-.1 2.9-1.1-.9 2.5-2.5 3.5-4.8 3.5-3 0-3.6-2.2-5.3-2.6-1.1-.3-2 .1-3.1 1.1Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "brain":
      return <BrainCircuit className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "cpu":
      return <Cpu className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "search":
      return <Search className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "network":
      return <Network className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "layers":
      return <Layers className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "workflow":
      return <Workflow className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "database":
      return <Database className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "layout":
      return <Layout className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "server":
      return <Server className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "git":
      return <GitBranch className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "cloud":
      return <Cloud className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "node":
      return <Server className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "chart":
      return <BarChart3 className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "code":
      return <Code2 className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    case "terminal":
      return <Terminal className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
    default:
      return <Sparkles className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />;
  }
}

function SkillPill({ skill }: { skill: SkillItem }) {
  return (
    <div className="group/pill inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/65 px-3.5 py-2 text-xs font-medium text-[#292929] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/95">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FAF7F5] text-[#302839] transition-transform duration-300 group-hover/pill:scale-110">
        <TechGlyph iconKey={skill.iconKey} />
      </span>
      <span>{skill.name}</span>
    </div>
  );
}

export function SkillCard({ category }: { category: SkillCategory }) {
  const surface = SURFACE_STYLES[category.surface];
  const spanClass =
    category.span === "wide" ? "lg:col-span-7" : "lg:col-span-5";

  return (
    <article
      className={`rounded-[1.75rem] border ${surface.border} ${surface.bg} flex h-full flex-col justify-between p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(48,40,57,0.06)] sm:p-7 ${spanClass}`}
    >
      <div>
        <h3 className="font-playfair text-xl font-medium text-[#292929] sm:text-2xl">
          {category.title}
        </h3>
        <p className="mt-1.5 text-sm text-[#625D67]">{category.subtitle}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2.5">
        {category.skills.map((skill) => (
          <SkillPill key={skill.name} skill={skill} />
        ))}
      </div>
    </article>
  );
}
