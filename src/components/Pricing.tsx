const tiers = [
  {
    name: "Starter",
    price: "$999",
    period: "/month",
    description: "Perfect for startups and small teams looking to establish their digital presence.",
    features: [
      "Custom 5-page website",
      "Mobile-first responsive design",
      "Basic SEO setup",
      "1 round of revisions",
      "Hosting setup",
      "Email support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$2,499",
    period: "/month",
    description: "For growing businesses that need a comprehensive digital strategy and execution.",
    features: [
      "Custom 10-page website",
      "UX research & prototyping",
      "Advanced SEO & analytics",
      "Content strategy",
      "3 rounds of revisions",
      "Priority email & chat support",
    ],
    cta: "Most Popular",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored solutions for organizations with complex needs and high-scale requirements.",
    features: [
      "Unlimited pages",
      "Custom web application development",
      "Full-stack engineering",
      "Dedicated project manager",
      "Ongoing optimization",
      "24/7 phone & chat support",
    ],
    cta: "Contact Us",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="section-padding bg-alpine-900/30"
      aria-label="Pricing plans"
    >
      <div className="container-main">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-4">
            Transparent{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-glacial to-glacial/70">
              Pricing
            </span>
          </h2>
          <p className="text-mist text-lg">
            No hidden fees, no surprises. Choose the plan that fits your needs.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`relative rounded-xl border p-6 md:p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                tier.highlighted
                  ? "border-glacial/40 bg-alpine-900/80 shadow-lg shadow-glacial/5 glow-teal"
                  : "border-alpine-700/40 bg-alpine-900/40 hover:border-alpine-600/60"
              }`}
            >
              {/* Popular badge */}
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-glacial px-4 py-1 text-xs font-semibold text-alpine-950">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  Recommended
                </div>
              )}

              {/* Tier name & price */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-snow mb-1">
                  {tier.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-snow">
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className="text-mist text-sm">{tier.period}</span>
                  )}
                </div>
                <p className="text-mist text-sm mt-2">{tier.description}</p>
              </div>

              {/* Features */}
              <ul className="flex-1 space-y-3 mb-8" role="list">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="mt-0.5 shrink-0 text-glacial"
                      aria-hidden="true"
                    >
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-snow/80">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                className={`inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 ${
                  tier.highlighted
                    ? "bg-glacial text-alpine-950 hover:bg-glacial-dark hover:shadow-lg hover:shadow-glacial/20"
                    : "border border-alpine-600 text-snow hover:bg-alpine-800/50"
                }`}
              >
                {tier.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
