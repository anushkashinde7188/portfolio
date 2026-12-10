import type { PastelSurface } from "@/types/portfolio";

export const SURFACE_STYLES: Record<
  PastelSurface,
  {
    bg: string;
    pill: string;
    iconBg: string;
    border: string;
    glow: string;
  }
> = {
  lavender: {
    bg: "bg-[#E9DFF8]/55",
    pill: "bg-[#E9DFF8]/85 text-[#302839]",
    iconBg: "bg-[#E9DFF8]",
    border: "border-white/70",
    glow: "from-[#E9DFF8]/60 via-white/30 to-transparent",
  },
  blush: {
    bg: "bg-[#F3DDE6]/55",
    pill: "bg-[#F3DDE6]/85 text-[#302839]",
    iconBg: "bg-[#F3DDE6]",
    border: "border-white/70",
    glow: "from-[#F3DDE6]/60 via-white/30 to-transparent",
  },
  blue: {
    bg: "bg-[#DEF0F7]/60",
    pill: "bg-[#DEF0F7]/90 text-[#302839]",
    iconBg: "bg-[#DEF0F7]",
    border: "border-white/70",
    glow: "from-[#DEF0F7]/60 via-white/30 to-transparent",
  },
  mint: {
    bg: "bg-[#E3F4DC]/55",
    pill: "bg-[#E3F4DC]/90 text-[#302839]",
    iconBg: "bg-[#E3F4DC]",
    border: "border-white/70",
    glow: "from-[#E3F4DC]/60 via-white/30 to-transparent",
  },
  peach: {
    bg: "bg-[#FADDD8]/55",
    pill: "bg-[#FADDD8]/85 text-[#302839]",
    iconBg: "bg-[#FADDD8]",
    border: "border-white/70",
    glow: "from-[#FADDD8]/60 via-white/30 to-transparent",
  },
  ivory: {
    bg: "bg-white/45",
    pill: "bg-[#FAF7F5]/90 text-[#302839]",
    iconBg: "bg-[#FAF7F5]",
    border: "border-white/75",
    glow: "from-white/60 via-[#FAF7F5]/30 to-transparent",
  },
};
