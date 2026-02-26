"use client";

import { useState } from "react";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5 lg:py-6">
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 text-2xl lg:text-3xl font-bold tracking-wider italic"
          >
            LOGO
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-10 ml-auto">
            {/* Menu with hover dropdown */}
            <div className="relative group">
              <span className="text-sm tracking-[0.2em] uppercase cursor-default hover:opacity-70 transition-opacity">
                Menu
              </span>
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200">
                <div className="bg-neutral-900 rounded-lg py-3 px-5 flex flex-col gap-2 min-w-[140px] shadow-xl border border-neutral-800">
                  <Link
                    href="/menu"
                    className="text-xs tracking-[0.2em] uppercase py-1.5 hover:text-neutral-400 transition-colors"
                  >
                    Jídlo
                  </Link>
                  <div className="border-t border-neutral-700" />
                  <Link
                    href="/napoje"
                    className="text-xs tracking-[0.2em] uppercase py-1.5 hover:text-neutral-400 transition-colors"
                  >
                    Nápoje
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/tydenni-nabidka"
              className="text-sm tracking-[0.2em] uppercase hover:opacity-70 transition-opacity"
            >
              Týdenní nabídka
            </Link>
            <Link
              href="/kontakt"
              className="text-sm tracking-[0.2em] uppercase hover:opacity-70 transition-opacity"
            >
              Kontakt
            </Link>
          </nav>

          {/* Hamburger / Close button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden relative z-10 w-8 h-8 ml-auto flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-5">
              <span
                className={`absolute left-0 h-[2px] bg-white rounded-full transition-all duration-400 ease-in-out ${
                  menuOpen
                    ? "w-6 top-[9px] rotate-45"
                    : "w-6 top-0 rotate-0"
                }`}
              />
              <span
                className={`absolute left-0 top-[9px] h-[2px] bg-white rounded-full transition-all duration-300 ease-in-out ${
                  menuOpen ? "w-0 opacity-0" : "w-4 opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-[2px] bg-white rounded-full transition-all duration-400 ease-in-out ${
                  menuOpen
                    ? "w-6 top-[9px] -rotate-45"
                    : "w-6 top-[18px] rotate-0"
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Spacer */}
      <div className="h-[68px] lg:h-[76px]" />
    </>
  );
}
