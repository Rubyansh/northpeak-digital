export default function Footer() {
  return (
    <footer className="py-10" role="contentinfo">
      <div className="container-main text-center">
        {/* Raw dash divider */}
        <p
          className="text-[0.45rem] text-stroke tracking-[0.3em] mb-4 select-none"
          aria-hidden="true"
        >
          ────────────────────────────────────────────────
        </p>

        {/* Tiny credit */}
        <p className="text-[0.5rem] text-ghost tracking-[0.15em] leading-loose">
          northpeak digital / san francisco / est. 2024
        </p>
        <p className="text-[0.45rem] text-ghost/50 tracking-[0.15em] mt-1">
          built for{" "}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ghost hover:text-paper transition-colors duration-300"
          >
            digital heroes training task
          </a>{" "}
          / made by rubyansh
        </p>
      </div>
    </footer>
  );
}
