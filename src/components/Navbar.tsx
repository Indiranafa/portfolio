"use client";

import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#organization", label: "Organization" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="
        fixed
        top-0
        left-0
        right-0
        z-50
        bg-[#050505]/95
        backdrop-blur-xl
        border-b
        border-white/10
      "
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="
            font-mono
            text-[15px]
            font-semibold
            gradient-text
            hover:opacity-80
            transition-all
            duration-300
          "
        >
          {"<"}indira /{">"}
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="
                relative
                text-sm
                text-zinc-400
                hover:text-white
                transition-all
                duration-300
                after:absolute
                after:left-0
                after:-bottom-1
                after:h-[2px]
                after:w-0
                after:bg-indigo-500
                after:transition-all
                after:duration-300
                hover:after:w-full
              "
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Button */}
        <button
          className="
            md:hidden
            text-zinc-400
            hover:text-white
            transition
          "
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
        >
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="
            md:hidden
            bg-[#050505]
            border-t
            border-white/10
            px-6
            py-4
            space-y-4
          "
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="
                block
                text-zinc-400
                hover:text-white
                transition
              "
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}