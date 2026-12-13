"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#marriages", label: "Community" },
  { href: "/#events", label: "Events" },
  { href: "/#stories", label: "Blog/Stories" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-sand/95 backdrop-blur supports-[backdrop-filter]:bg-sand/80">
      <nav className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Logo />

        {/* Desktop */}
        <div className="hidden items-center gap-9 md:flex">
          <ul className="flex items-center gap-9 text-[13px] text-ink">
            {LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition-colors hover:text-maroon">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/signup"
            className="rounded-full border border-maroon px-9 py-2 text-[13px] font-medium text-maroon transition-colors hover:bg-maroon hover:text-white"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="touch-target -mr-2 flex items-center justify-center text-maroon md:hidden"
          onClick={() => setIsOpen((o) => !o)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-black/5 bg-sand md:hidden">
          <ul className="flex flex-col items-center gap-1 py-4 text-sm text-ink">
            {LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="block px-4 py-2.5 hover:text-maroon" onClick={() => setIsOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex gap-3">
              <Link
                href="/login"
                className="rounded-full px-6 py-2 text-sm font-medium text-maroon"
                onClick={() => setIsOpen(false)}
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="rounded-full border border-maroon px-7 py-2 text-sm font-medium text-maroon hover:bg-maroon hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
