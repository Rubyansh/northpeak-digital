export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t border-alpine-800/50 bg-alpine-950"
      role="contentinfo"
    >
      <div className="container-main py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-lg font-bold tracking-tight mb-3"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 2L30 28H2L16 2Z"
                  fill="currentColor"
                  className="text-glacial"
                />
                <path
                  d="M16 10L22 22H10L16 10Z"
                  fill="currentColor"
                  className="text-sunrise"
                />
              </svg>
              <span className="text-snow">NorthPeak</span>
              <span className="text-glacial font-light">Digital</span>
            </a>
            <p className="text-mist text-sm leading-relaxed max-w-xs">
              Strategy, design, and development for brands reaching new heights.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-snow mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2" role="list">
              {["Services", "Results", "Pricing", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-mist hover:text-glacial transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-sm font-semibold text-snow mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-2 text-sm text-mist" role="list">
              <li>hello@northpeak.digital</li>
              <li>San Francisco, CA</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-alpine-800/30 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-mist">
          <p>
            &copy; {currentYear} NorthPeak Digital. All rights reserved.
          </p>
          <p>
            Built for{" "}
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-glacial hover:text-glacial-dark underline underline-offset-2 transition-colors"
            >
              Digital Heroes Training Task
            </a>{" "}
            &middot; Made by Rubyansh Chadha
          </p>
        </div>
      </div>
    </footer>
  );
}
