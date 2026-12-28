import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-[#C7C9CC]/20 bg-[#000000] text-[#C7C9CC]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 text-[#FFFFFF]">
              <BrandMark size={34} />
              <span className="font-editorial text-base font-bold tracking-[0.16em] uppercase">
                Gary Production
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C7C9CC]">
              Independent technology and digital product studio engineering custom
              web platforms, AI/ML systems, Flutter mobile apps, and interactive
              digital experiences.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFFFFF]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/work" className="hover:text-[#FFFFFF]">
                  Work Archive
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#FFFFFF]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/lab" className="hover:text-[#FFFFFF]">
                  Digital Lab
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-[#FFFFFF]">
                  Studio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FFFFFF]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFFFFF]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/gary-production-ft"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFFFFF]"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@garyproduction.dev"
                  className="hover:text-[#FFFFFF]"
                >
                  hello@garyproduction.dev
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FFFFFF]">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C7C9CC]/20 pt-8 font-mono text-xs sm:flex-row sm:items-center">
          <p>© 2026 GARY PRODUCTION. All rights reserved.</p>
          <p className="text-[#C7C9CC]">
            Engineered with Next.js, TypeScript &amp; Three.js
          </p>
        </div>
      </div>
    </footer>
  );
}
