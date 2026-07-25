const services = [
  {
    title: "Strategy",
    description:
      "Market research, competitive analysis, and go-to-market planning that sets your brand up for success from day one.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "UX Design",
    description:
      "User-centered interfaces that are intuitive, accessible, and crafted to guide every visitor toward their goal.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M3 9h18M9 3v18" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    title: "Development",
    description:
      "Fast, scalable web applications built with modern frameworks and rigorous performance standards.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "SEO & Growth",
    description:
      "Data-driven SEO strategies and performance marketing that drive qualified traffic and measurable results.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 16l4-8 4 4 4-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Data Analytics",
    description:
      "Custom dashboards, tracking infrastructure, and actionable insights that help you make smarter decisions.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 20V10M18 20V4M6 20v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Content Marketing",
    description:
      "Story-driven content strategies that build authority, engage audiences, and convert readers into customers.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding bg-alpine-900/30"
      aria-label="Our services"
    >
      <div className="container-main">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-4">
            Everything You Need to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-glacial to-glacial/70">
              Succeed Online
            </span>
          </h2>
          <p className="text-mist text-lg">
            From strategy through execution, we provide end-to-end digital
            services that deliver real results.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <article
              key={service.title}
              className="group rounded-xl border border-alpine-700/50 bg-alpine-900/40 p-6 md:p-8 transition-all duration-300 hover:border-glacial/30 hover:bg-alpine-900/80 hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-glacial/10 text-glacial group-hover:bg-glacial/20 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-snow mb-2">
                {service.title}
              </h3>
              <p className="text-mist text-sm leading-relaxed">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
