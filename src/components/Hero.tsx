export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-alpine-950 via-alpine-900 to-alpine-950" />

      {/* Decorative mountain shape */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-alpine-950 to-transparent z-10"
        aria-hidden="true"
      />

      {/* Animated gradient orbs */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-glacial/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-sunrise/8 blur-3xl"
        aria-hidden="true"
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-20 container-main text-center max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-glacial/20 bg-glacial/5 px-4 py-1.5 text-sm text-glacial mb-8">
          <span className="h-2 w-2 rounded-full bg-glacial animate-pulse" />
          Digital agency — reaching new heights
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          <span className="text-snow">We Build Digital </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-glacial to-glacial/70">
            That Works.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-mist max-w-2xl mx-auto mb-10 leading-relaxed">
          Strategy, design, and development for brands that want to reach new
          heights. We turn ambitious ideas into digital experiences that
          perform.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-glacial text-alpine-950 px-8 py-3.5 font-semibold text-base hover:bg-glacial-dark transition-all duration-200 hover:shadow-lg hover:shadow-glacial/25 glow-teal"
          >
            Start Your Project
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-lg border border-alpine-600 text-snow px-8 py-3.5 font-medium text-base hover:bg-alpine-800/50 transition-all duration-200"
          >
            See Our Services
          </a>
        </div>

        {/* Social proof stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-glacial">
              120+
            </div>
            <div className="text-sm text-mist mt-1">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-glacial">
              98%
            </div>
            <div className="text-sm text-mist mt-1">Client Satisfaction</div>
          </div>
          <div className="text-center col-span-2 md:col-span-1">
            <div className="text-2xl md:text-3xl font-bold text-glacial">
              5+
            </div>
            <div className="text-sm text-mist mt-1">Years in Business</div>
          </div>
        </div>
      </div>
    </section>
  );
}
