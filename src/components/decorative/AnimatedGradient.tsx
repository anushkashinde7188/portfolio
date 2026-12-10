export function AnimatedGradient() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAF7F5]"
    >
      {/* Continuous fluid pastel mesh matching reference corner placement */}
      <div
        className="animate-mesh-drift absolute -inset-[8%]"
        style={{
          background: [
            /* Lavender glow in upper-left */
            "radial-gradient(48% 46% at 10% 10%, rgba(233, 223, 248, 0.92) 0%, rgba(233, 223, 248, 0.35) 52%, transparent 82%)",
            /* Blush pink & soft peach in upper-right */
            "radial-gradient(46% 44% at 88% 12%, rgba(243, 221, 230, 0.9) 0%, rgba(250, 221, 216, 0.52) 48%, transparent 82%)",
            /* Soft peach warm kiss mid-right */
            "radial-gradient(36% 34% at 78% 36%, rgba(250, 221, 216, 0.65) 0%, transparent 74%)",
            /* Pale mint green glow in lower-left */
            "radial-gradient(48% 46% at 12% 88%, rgba(227, 244, 220, 0.88) 0%, rgba(227, 244, 220, 0.25) 55%, transparent 84%)",
            /* Powder blue glow in lower-right */
            "radial-gradient(46% 46% at 88% 88%, rgba(222, 240, 247, 0.92) 0%, rgba(222, 240, 247, 0.3) 55%, transparent 84%)",
            /* Soft ivory core around center content */
            "radial-gradient(52% 48% at 50% 48%, rgba(250, 247, 245, 0.9) 0%, rgba(250, 247, 245, 0) 80%)",
          ].join(", "),
        }}
      />
    </div>
  );
}
