"use client";

import { useState, useEffect } from "react";

const sections = [
  { label: "opening", href: "#" },
  { label: "capabilities", href: "#services" },
  { label: "proof", href: "#results" },
  { label: "investment", href: "#pricing" },
  { label: "talk", href: "#contact" },
];

export default function Nav() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);

      // Determine current section from scroll position
      const scrollY = window.scrollY + 200;
      let active = 0;
      for (let i = sections.length - 1; i >= 1; i--) {
        const el = document.querySelector(sections[i].href);
        if (el && el.getBoundingClientRect().top + window.scrollY <= scrollY + 100) {
          active = i;
          break;
        }
      }
      setCurrent(active);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <nav
      className={`fixed right-5 z-50 transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      } ${open ? "bottom-auto top-1/2 -translate-y-1/2" : "bottom-6"}`}
      aria-label="Section navigation"
    >
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="text-ghost hover:text-paper text-[0.55rem] tracking-[0.2em] uppercase transition-colors duration-300"
          aria-label="Show navigation"
        >
          ↓
        </button>
      ) : (
        <div>
          <button
            onClick={() => setOpen(false)}
            className="block text-ghost hover:text-paper text-[0.55rem] tracking-[0.2em] uppercase mb-4 transition-colors duration-300"
            aria-label="Close navigation"
          >
            ↑ close
          </button>
          <ul className="space-y-2.5 text-right" role="list">
            {sections.map((section, idx) => (
              <li key={section.label}>
                <a
                  href={section.href}
                  className={`text-[0.6rem] tracking-[0.15em] uppercase transition-colors duration-300 ${
                    idx === current
                      ? "text-signal"
                      : "text-ghost hover:text-paper"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")} / {section.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
