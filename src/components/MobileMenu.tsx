"use client";

import { useState } from "react";
import Link from "next/link";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [menuExpanded, setMenuExpanded] = useState(false);

  return (
    <div
      className={`fixed inset-0 z-40 bg-black text-white transition-all duration-500 lg:hidden ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <nav className="flex flex-col items-center pt-28 gap-8">
        {/* Menu with sub-items */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => setMenuExpanded(!menuExpanded)}
            className="text-sm tracking-[0.25em] uppercase hover:opacity-70 transition-opacity flex items-center gap-2"
          >
            Menu
            <svg
              className={`w-3 h-3 transition-transform duration-300 ${menuExpanded ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <div
            className={`flex flex-col items-center gap-4 overflow-hidden transition-all duration-400 ${
              menuExpanded ? "max-h-40 mt-5 opacity-100" : "max-h-0 mt-0 opacity-0"
            }`}
          >
            <Link
              href="/menu"
              className="text-xs tracking-[0.25em] uppercase text-neutral-400 hover:text-white transition-colors"
              onClick={onClose}
            >
              Jídlo
            </Link>
            <Link
              href="/napoje"
              className="text-xs tracking-[0.25em] uppercase text-neutral-400 hover:text-white transition-colors"
              onClick={onClose}
            >
              Nápoje
            </Link>
          </div>
        </div>

        <Link
          href="/tydenni-nabidka"
          className="text-sm tracking-[0.25em] uppercase hover:opacity-70 transition-opacity"
          onClick={onClose}
        >
          Týdenní nabídka
        </Link>
        <Link
          href="/kontakt"
          className="text-sm tracking-[0.25em] uppercase hover:opacity-70 transition-opacity"
          onClick={onClose}
        >
          Kontakt
        </Link>
      </nav>
    </div>
  );
}
