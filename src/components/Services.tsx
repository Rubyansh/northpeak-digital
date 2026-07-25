const capabilities = [
  { title: "strategy", desc: "razor-sharp market intelligence" },
  { title: "design", desc: "raw. unpolished. effective." },
  { title: "code", desc: "solid. ships fast. doesn't break." },
  { title: "growth", desc: "relentless. data-driven. obsessive." },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative min-h-screen flex flex-col justify-center py-24 md:py-32"
      aria-label="Capabilities"
    >
      <div className="container-main">
        {/* Crossed-out playbook reference */}
        <h2 className="sr-only">Our capabilities</h2>
        <p
          className="text-[clamp(0.65rem,1vw,0.85rem)] text-ghost mb-10 md:mb-14 leading-relaxed tracking-wide"
          style={{ transform: "rotate(-0.4deg)" }}
        >
          <span className="line-through decoration-signal/40 decoration-[1.5px]">
            the playbook:
          </span>
          <br />
          hero &rarr; gradient &rarr; cta &rarr; cards
          <br />
          <span className="text-signal">we burned it.</span>
        </p>

        {/* Capabilities list — right-aligned, mixed rotations */}
        <div className="space-y-5 md:space-y-7">
          {capabilities.map((item, i) => (
            <div
              key={item.title}
              className="text-right"
              style={{ transform: `rotate(${i % 2 === 0 ? 0.6 : -0.5}deg)` }}
            >
              <span className="text-[clamp(1.8rem,4.5vw,3.2rem)] font-bold text-paper block leading-[1.1]">
                {item.title}
              </span>
              <span className="text-[clamp(0.65rem,1.1vw,0.85rem)] text-ghost block mt-1 tracking-wide">
                — {item.desc}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
