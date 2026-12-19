"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Imperial Legacy", href: "/imperial-legacy" },
  { label: "African Jazz Village", href: "/african-jazz-village" },
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Gardens & Pool", href: "/gardens" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "bg-forest-deep/95 backdrop-blur-sm shadow-[0_1px_0_0_var(--color-gold)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-20">
        <Link
          href="/"
          className="font-display text-ivory text-xl md:text-2xl tracking-wide"
        >
          Ghion <span className="text-gold italic font-normal">Hotel</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-ivory/90 text-[0.78rem] tracking-[0.12em] uppercase font-medium hover:text-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            className="border border-gold text-gold text-[0.72rem] tracking-[0.18em] uppercase font-semibold px-5 py-2.5 hover:bg-gold hover:text-forest-deep transition-colors"
          >
            Book Now
          </Link>
        </nav>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-ivory p-2 -mr-2"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav className="lg:hidden bg-forest-deep border-t border-gold/30 px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-ivory text-sm tracking-[0.1em] uppercase font-medium"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            onClick={() => setOpen(false)}
            className="border border-gold text-gold text-sm tracking-[0.14em] uppercase font-semibold px-5 py-3 text-center"
          >
            Book Now
          </Link>
        </nav>
      )}
    </header>
  );
}
