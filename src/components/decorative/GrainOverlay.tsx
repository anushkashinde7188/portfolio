export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] hidden opacity-[0.025] md:block"
      style={{
        backgroundImage:
          "radial-gradient(rgba(48, 40, 57, 0.55) 0.5px, transparent 0.5px)",
        backgroundSize: "14px 14px",
      }}
    />
  );
}
