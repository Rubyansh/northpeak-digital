export default function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-x-hidden"
      aria-label="Opening statement"
    >
      {/* Screen-reader accessible heading */}
      <h1 className="sr-only">Northpeak Digital — we build digital that doesn&apos;t blend in</h1>

      {/* Massive northpeak — bleeds off top-right edge */}
      <span
        className="absolute top-[-0.08em] right-[-0.05em] text-[clamp(4rem,18vw,14rem)] font-bold leading-[0.75] text-signal select-none pointer-events-none"
        style={{ transform: "rotate(0.3deg)" }}
        aria-hidden="true"
      >
        northpeak
      </span>

      {/* Smaller "digital" below */}
      <span
        className="absolute top-[clamp(3.2rem,14vw,10.5rem)] right-[0.6em] text-[clamp(1.4rem,5.5vw,3.5rem)] font-light text-signal select-none pointer-events-none"
        style={{ transform: "rotate(-0.6deg)" }}
        aria-hidden="true"
      >
        digital
      </span>

      {/* Tagline — rotated, left side */}
      <p
        className="absolute bottom-[18vh] left-[5%] max-w-[32ch] text-[clamp(0.85rem,1.8vw,1.15rem)] text-paper/80 leading-snug tracking-tight"
        style={{ transform: "rotate(-1.8deg)" }}
      >
        we build digital
        <br />
        that doesn&apos;t blend in.
      </p>

      {/* Scroll indicator */}
      <span
        className="absolute bottom-6 right-6 text-ghost text-[0.55rem] tracking-[0.2em] uppercase select-none pointer-events-none"
        aria-hidden="true"
      >
        ↓ scroll
      </span>
    </section>
  );
}
