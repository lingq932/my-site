"use client";

import { useState } from "react";

interface HighlightTagProps {
  label: string;
  description: string;
}

export default function HighlightTag({ label, description }: HighlightTagProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="text-left transition-all duration-300 ease-in-out"
    >
      <div className="flex items-center gap-1.5 py-1.5 hover:opacity-70 transition-opacity">
        <span
          className="text-[13px] md:text-[15px] font-normal tracking-[0.08em] uppercase text-black/70"
          style={{ fontFamily: "var(--font-geist-mono)" }}
        >
          {label}
        </span>
        <svg
          className={`w-2.5 h-2.5 text-black/25 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-20 opacity-100 mt-1" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-xs text-black/40 leading-relaxed">{description}</p>
      </div>
    </button>
  );
}
