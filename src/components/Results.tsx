const testimonials = [
  {
    quote:
      "NorthPeak transformed our online presence. Our traffic increased by 300% in three months, and our conversion rate doubled. They didn't just build a website — they built a growth engine.",
    author: "Sarah Chen",
    role: "CEO, Meridian Health",
    metric: "+300%",
    metricLabel: "Organic Traffic",
  },
  {
    quote:
      "Working with NorthPeak felt like having an extension of our own team. They understood our vision immediately and delivered beyond expectations. The analytics dashboard alone has been a game-changer.",
    author: "Marcus Johnson",
    role: "VP Product, Finova",
    metric: "2.5×",
    metricLabel: "Conversion Rate",
  },
  {
    quote:
      "We'd been burned by agencies before. NorthPeak was different — transparent, disciplined, and relentlessly focused on results. Our platform has never been faster or more reliable.",
    author: "Elena Rodriguez",
    role: "CTO, ScaleUp Labs",
    metric: "99.98%",
    metricLabel: "Uptime",
  },
];

export default function Results() {
  return (
    <section id="results" className="section-padding" aria-label="Results and testimonials">
      <div className="container-main">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-4">
            Results That{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sunrise to-sunrise/70">
              Speak
            </span>
          </h2>
          <p className="text-mist text-lg">
            We measure our success by the outcomes we deliver for our clients.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((item) => (
            <article
              key={item.author}
              className="relative rounded-xl border border-alpine-700/40 bg-alpine-900/30 p-6 md:p-8 flex flex-col"
            >
              {/* Metric highlight */}
              <div className="mb-4">
                <div className="text-3xl md:text-4xl font-bold text-sunrise">
                  {item.metric}
                </div>
                <div className="text-sm text-mist">{item.metricLabel}</div>
              </div>

              {/* Quote */}
              <blockquote className="flex-1">
                <p className="text-snow/80 text-sm leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-alpine-700/30">
                <div className="h-10 w-10 rounded-full bg-glacial/20 flex items-center justify-center text-glacial font-semibold text-sm">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-medium text-snow">
                    {item.author}
                  </div>
                  <div className="text-xs text-mist">{item.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
