const metrics = [
  { value: "+300%", label: "organic traffic", source: "meridian health" },
  { value: "2.5×", label: "conversion rate", source: "finova" },
  { value: "99.98%", label: "uptime", source: "scaleup labs" },
];

export default function Results() {
  return (
    <section
      id="results"
      className="relative min-h-screen flex flex-col justify-center py-24 md:py-32"
      aria-label="Proof"
    >
      <div className="container-main">
        <h2 className="sr-only">Results and proof</h2>
        <div className="space-y-10 md:space-y-14">
          {metrics.map((item, i) => (
            <div
              key={item.source}
              className={
                i === 0
                  ? "text-right mr-0 md:mr-12"
                  : i === 1
                  ? "text-center"
                  : "text-left ml-0 md:ml-12"
              }
              style={{ transform: `rotate(${i === 0 ? 0.4 : i === 1 ? -0.3 : 0.7}deg)` }}
            >
              <span className="text-[clamp(2.8rem,9vw,4.5rem)] font-bold text-signal block leading-[0.9]">
                {item.value}
              </span>
              <span className="text-[clamp(0.85rem,1.6vw,1.1rem)] text-paper block mt-1.5">
                {item.label}
              </span>
              <span className="text-[0.5rem] text-ghost tracking-[0.2em] uppercase block mt-1">
                {item.source}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
