"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { motion, AnimatePresence } from "motion/react";
import { METALLIC_SPRING } from "@/lib/motion";

const NAV_LINKS = [
  { num: "01", href: "/work", label: "Work" },
  { num: "02", href: "/services", label: "Services" },
  { num: "03", href: "/lab", label: "Lab" },
  { num: "04", href: "/studio", label: "Studio" },
  { num: "05", href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#C7C9CC]/20 bg-[#000000]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-3 text-[#FFFFFF] transition-opacity hover:opacity-80"
          >
            <BrandMark size={34} />
            <span className="font-editorial text-sm font-bold tracking-[0.18em] uppercase">
              Gary Production
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#C7C9CC]/30 bg-[#000000] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:border-[#FFFFFF]"
          >
            <span>{open ? "Close" : "Menu"}</span>
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Full-Screen Numbered Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#000000]/95 px-6 pt-24 pb-12 backdrop-blur-xl sm:px-12"
          >
            <nav aria-label="Full screen navigation" className="mx-auto w-full max-w-5xl">
              <ul className="divide-y divide-[#C7C9CC]/20 border-t border-b border-[#C7C9CC]/20">
                {NAV_LINKS.map((link, idx) => {
                  const active =
                    pathname === link.href ||
                    (link.href !== "/" && pathname.startsWith(link.href));
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: -18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...METALLIC_SPRING, delay: idx * 0.045 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-baseline justify-between py-5 transition-colors hover:text-[#C7C9CC]"
                      >
                        <div className="flex items-baseline gap-6">
                          <span className="font-mono text-xs text-[#C7C9CC]">
                            {link.num}
                          </span>
                          <span
                            className={`font-editorial text-3xl font-bold uppercase sm:text-5xl ${
                              active ? "chrome-text" : "text-[#FFFFFF]"
                            }`}
                          >
                            {link.label}
                          </span>
                        </div>
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#C7C9CC] opacity-0 transition-opacity group-hover:opacity-100">
                          Enter →
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mx-auto flex w-full max-w-5xl flex-col justify-between gap-4 font-mono text-xs text-[#C7C9CC] sm:flex-row">
              <span>GARY PRODUCTION // INDEPENDENT STUDIO</span>
              <span>github.com/gary-production-ft</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
