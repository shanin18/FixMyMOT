"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#0d1b2a] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-[#d62b31] rounded px-2 py-1">
            <span className="font-black text-white text-lg tracking-tight">FMM</span>
          </div>
          <div>
            <span className="font-black text-white text-lg">Fix</span>
            <span className="font-black text-[#d62b31] text-lg">My</span>
            <span className="font-black text-white text-lg">MOT</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-gray-300 hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/guides" className="text-gray-300 hover:text-white transition-colors">
            MOT Guides
          </Link>
          <Link href="/#how-it-works" className="text-gray-300 hover:text-white transition-colors">
            How It Works
          </Link>
          <Link href="/#get-quotes" className="bg-[#d62b31] hover:bg-[#b01f24] text-white px-4 py-2 rounded-md transition-colors">
            Get Free Quotes
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-300 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1a2e44] border-t border-white/10 px-4 py-3 flex flex-col gap-3 text-sm font-medium">
          <Link href="/" className="text-gray-300 hover:text-white py-1" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/guides" className="text-gray-300 hover:text-white py-1" onClick={() => setMenuOpen(false)}>MOT Guides</Link>
          <Link href="/#how-it-works" className="text-gray-300 hover:text-white py-1" onClick={() => setMenuOpen(false)}>How It Works</Link>
          <Link href="/#get-quotes" className="bg-[#d62b31] text-white px-4 py-2 rounded-md text-center" onClick={() => setMenuOpen(false)}>Get Free Quotes</Link>
        </div>
      )}
    </header>
  );
}
