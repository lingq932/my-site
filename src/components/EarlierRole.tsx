"use client";

import { useState } from "react";

interface EarlierRoleProps {
  company: string;
  role: string;
  period: string;
  description: string;
}

export default function EarlierRole({ company, role, period, description }: EarlierRoleProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 hover:opacity-70 transition-opacity whitespace-nowrap"
      >
        <span className="text-sm text-black/70">{company}</span>
        <span className="text-xs text-black/30">{role}</span>
        <span className="text-xs text-black/25">{period}</span>
        <svg
          className={`w-2.5 h-2.5 text-black/25 transition-transform duration-300 flex-shrink-0 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <p className="text-xs text-black/40 leading-relaxed mt-1.5 animate-[fadeIn_300ms_ease-in-out]">
          {description}
        </p>
      )}
    </div>
  );
}
