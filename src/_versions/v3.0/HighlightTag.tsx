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
      className="text-left transition-all duration-500 ease-in-out border-b border-[#1A1A1A]/[0.06] py-3.5 w-full group"
    >
      <div className="flex items-center justify-between">
        <span
          className="text-[13px] font-normal tracking-[0.02em] text-[#1A1A1A]/60 group-hover:text-[#D4AF37] transition-colors duration-500"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {label}
        </span>
        <svg
          className={`w-2.5 h-2.5 text-[#D4AF37]/40 transition-transform duration-500 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-20 opacity-100 mt-2" : "max-h-0 opacity-0"
        }`}
      >
        <p
          className="text-[11px] text-[#1A1A1A]/35 leading-[1.7]"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {description}
        </p>
      </div>
    </button>
  );
}
