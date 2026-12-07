"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { EASE_EXECUTIVE } from "@/lib/motion";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/services", label: "Advisory" },
  { href: "/work", label: "Engagements" },
  { href: "/approach", label: "Approach" },
  { href: "/contact", label: "Consult" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F6]/95 backdrop-blur-sm border-b border-[#E4E4E7]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-3 text-sm font-semibold tracking-[0.22em] text-[#111111]"
        >
          <span className="w-2 h-2 bg-[#1E3A8A] inline-block transition-transform duration-300 group-hover:scale-125" />
          <span>MOOHIT.IN</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm transition-colors duration-200 ${
                  isActive
                    ? "text-[#111111] font-medium"
                    : "text-[#52525B] hover:text-[#111111]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ duration: 0.35, ease: EASE_EXECUTIVE }}
                    className="absolute left-3.5 right-3.5 -bottom-[1px] h-[2px] bg-[#1E3A8A]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#111111] text-white hover:bg-[#1E3A8A] transition-colors duration-200"
          >
            <span>Book Advisory</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-[#111111] border border-[#E4E4E7] bg-white"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_EXECUTIVE }}
            className="md:hidden overflow-hidden border-t border-[#E4E4E7] bg-white"
          >
            <nav className="px-6 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2.5 px-3 text-sm border-l-2 transition-colors ${
                      isActive
                        ? "border-[#1E3A8A] text-[#111111] font-medium bg-[#F8F8F6]"
                        : "border-transparent text-[#52525B]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
