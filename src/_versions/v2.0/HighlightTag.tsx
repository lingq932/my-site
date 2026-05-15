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
      className="text-left transition-all duration-300 ease-in-out border-b border-black/10 pb-2 w-full"
    >
      <div className="flex items-center justify-between hover:opacity-70 transition-opacity">
        <span className="text-sm font-semibold text-black/70">{label}</span>
        <svg
          className={`w-3 h-3 text-black/25 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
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
          isOpen ? "max-h-20 opacity-100 mt-2" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-xs text-black/40 leading-relaxed">{description}</p>
      </div>
    </button>
  );
}
