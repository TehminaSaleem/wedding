"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { couple, navLinks } from "@/lib/config";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initials = `${couple.partnerOne[0]}${couple.partnerTwo[0]}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-paper/92 backdrop-blur-md border-b border-line shadow-sage"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* formal top rule, like the edge of an invitation card */}
      <div className="h-[3px] bg-sage/90" />

      <nav className="mx-auto max-w-6xl px-6 md:px-10 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center font-display italic text-xl tracking-wide text-ink group"
          aria-label="Home"
        >
          <span className="relative inline-flex items-center justify-center w-11 h-11 mr-3 shrink-0">
            <span className="absolute inset-0 rounded-full border border-sage" />
            <span className="absolute inset-[3px] rounded-full border border-sage-soft/50" />
            <span className="relative font-mono not-italic text-[0.7rem] tracking-widest text-sage">
              {initials}
            </span>
          </span>
          <span className="group-hover:text-sage transition-colors">
            {couple.partnerOne} &amp; {couple.partnerTwo}
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`eyebrow relative pb-1 transition-colors ${
                    active ? "text-sage" : "text-ink-dim hover:text-ink"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-sage" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          className="lg:hidden text-ink"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <ul className="lg:hidden flex flex-col gap-1 px-6 pb-6">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`eyebrow block py-3 border-b border-line ${
                    active ? "text-sage" : "text-ink-dim"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </header>
  );
}
