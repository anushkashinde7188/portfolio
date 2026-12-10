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
      <p className="mb-3 text-xs font-medium tracking-[0.22em] text-[#827986] uppercase">
        {eyebrow}
      </p>
      <h2 className="font-playfair text-[clamp(2.25rem,4vw,4rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#292929]">
        {titleLead}{" "}
        {titleAccent ? (
          <span className="font-cormorant italic font-normal text-[#806899]">
            {titleAccent}
          </span>
        ) : null}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-[#625D67] sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
