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
    bg: "bg-[#E9DFF8]/72 md:bg-[#E9DFF8]/58",
    pill: "bg-[#E9DFF8]/90 text-[#302839]",
    iconBg: "bg-[#E9DFF8]",
    border: "border-white/80",
    glow: "from-[#E9DFF8]/60 via-white/30 to-transparent",
  },
  blush: {
    bg: "bg-[#F3DDE6]/72 md:bg-[#F3DDE6]/58",
    pill: "bg-[#F3DDE6]/90 text-[#302839]",
    iconBg: "bg-[#F3DDE6]",
    border: "border-white/80",
    glow: "from-[#F3DDE6]/60 via-white/30 to-transparent",
  },
  blue: {
    bg: "bg-[#DEF0F7]/75 md:bg-[#DEF0F7]/62",
    pill: "bg-[#DEF0F7]/90 text-[#302839]",
    iconBg: "bg-[#DEF0F7]",
    border: "border-white/80",
    glow: "from-[#DEF0F7]/60 via-white/30 to-transparent",
  },
  mint: {
    bg: "bg-[#E3F4DC]/72 md:bg-[#E3F4DC]/58",
    pill: "bg-[#E3F4DC]/90 text-[#302839]",
    iconBg: "bg-[#E3F4DC]",
    border: "border-white/80",
    glow: "from-[#E3F4DC]/60 via-white/30 to-transparent",
  },
  peach: {
    bg: "bg-[#FADDD8]/72 md:bg-[#FADDD8]/58",
    pill: "bg-[#FADDD8]/90 text-[#302839]",
    iconBg: "bg-[#FADDD8]",
    border: "border-white/80",
    glow: "from-[#FADDD8]/60 via-white/30 to-transparent",
  },
  ivory: {
    bg: "bg-white/65 md:bg-white/48",
    pill: "bg-[#FAF7F5]/95 text-[#302839]",
    iconBg: "bg-[#FAF7F5]",
    border: "border-white/80",
    glow: "from-white/60 via-[#FAF7F5]/30 to-transparent",
  },
};
