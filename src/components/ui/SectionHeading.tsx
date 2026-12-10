import { Reveal } from "@/components/animations/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  titleLead: string;
  titleAccent?: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  titleLead,
  titleAccent,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl";

  return (
    <Reveal className={alignment}>
      <p className="mb-2.5 text-xs font-medium tracking-[0.2em] text-[#5F5768] uppercase sm:mb-3">
        {eyebrow}
      </p>
      <h2 className="font-playfair text-[clamp(1.95rem,4vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#242129]">
        {titleLead}{" "}
        {titleAccent ? (
          <span className="font-cormorant italic font-normal text-[#6B5285]">
            {titleAccent}
          </span>
        ) : null}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-[0.98rem] leading-relaxed text-[#534D59] sm:mt-4 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
