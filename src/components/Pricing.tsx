const plans = [
  { name: "starter", price: "$999", period: "/mo" },
  { name: "professional", price: "$2,499", period: "/mo" },
  { name: "enterprise", price: "ask", period: "" },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative min-h-screen flex flex-col justify-center py-24 md:py-32"
      aria-label="Investment"
    >
      <div className="container-main flex justify-center">
        <h2 className="sr-only">Pricing plans</h2>
        <div
          className="inline-block w-full max-w-sm"
          style={{ transform: "rotate(1.1deg)" }}
        >
          {/* Receipt */}
          <div className="border border-stroke p-6 md:p-8">
            {/* Receipt header */}
            <p className="text-[0.65rem] text-ghost tracking-[0.3em] uppercase text-center mb-8 select-none">
              ——— receipt ———
            </p>

            {/* Line items */}
            <div className="space-y-5 mb-6">
              {plans.map((item) => (
                <div
                  key={item.name}
                  className="flex justify-between items-baseline gap-4 text-[clamp(0.95rem,1.8vw,1.3rem)]"
                >
                  <span className="text-paper">{item.name}</span>
                  <span className="text-paper tabular-nums">
                    {item.price}
                    {item.period && (
                      <span className="text-ghost text-[0.65rem] tracking-wide">
                        {item.period}
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>

            {/* Footer note */}
            <p className="text-[0.6rem] text-ghost tracking-wider text-center mb-8">
              (no hidden fees. ever.)
            </p>

            {/* CTA links */}
            <div className="border-t border-stroke pt-5 text-center space-y-2">
              <a
                href="#contact"
                className="inline-block text-[0.75rem] text-paper hover:text-signal tracking-[0.2em] uppercase transition-colors duration-300"
              >
                [ get started ]
              </a>
              <br />
              <a
                href="#contact"
                className="inline-block text-[0.65rem] text-ghost hover:text-paper tracking-[0.2em] uppercase transition-colors duration-300"
              >
                [ talk to us ]
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
