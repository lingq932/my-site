"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "首页" },
  { id: "experience", label: "经历" },
  { id: "works", label: "作品" },
  { id: "contact", label: "联系" },
];

export default function NavBar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const offsets = sections.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: el.getBoundingClientRect().top };
      });

      const current = offsets.reduce((closest, section) => {
        if (section.top <= 100 && section.top > closest.top) return section;
        if (closest.top > 100 && section.top < closest.top) return section;
        return closest;
      });

      setActive(current.id);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.04)]"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-center gap-8">
        {sections.map((section, i) => (
          <div key={section.id} className="flex items-center gap-8">
            {i > 0 && <span className="text-black/15">/</span>}
            <a
              href={`#${section.id}`}
              className={`relative text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${
                active === section.id
                  ? "text-black"
                  : "text-black/40 hover:text-black/70"
              }`}
            >
              {section.label}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-black transition-all duration-300 ${
                  active === section.id ? "w-full" : "w-0"
                }`}
              />
            </a>
          </div>
        ))}
      </div>
    </nav>
  );
}
