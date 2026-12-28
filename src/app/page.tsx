import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects, getFeaturedProjects } from "@/lib/github";
import { OpeningSequence } from "@/components/OpeningSequence";
import { MetallicButton } from "@/components/ui/MetallicButton";
import { MetallicCard } from "@/components/ui/MetallicCard";
import { ShowreelPlayer } from "@/components/ShowreelPlayer";
import { CLIENT_LOGOS, TESTIMONIALS } from "@/data/studio-content";
import { getWhatsAppUrl } from "@/config/site";

const SERVICES = [
  { num: "01", title: "AI & Machine Learning", desc: "Intelligent matching systems, predictive models, and applied ML pipelines." },
  { num: "02", title: "Web Engineering", desc: "High-craft Next.js, TypeScript, and React platforms engineered for speed." },
  { num: "03", title: "Mobile Applications", desc: "Cross-platform Flutter applications built for real-world operations." },
  { num: "04", title: "SaaS Platforms", desc: "Multi-tenant architectures, dashboards, and operational software." },
  { num: "05", title: "Business Automation", desc: "API integrations, data pipelines, and automated workflows." },
  { num: "06", title: "Interactive Experiences", desc: "Editorial storefronts and Three.js / WebGL brand flagships." },
];

export default async function HomePage() {
  const [featured, allProjects] = await Promise.all([
    getFeaturedProjects(),
    getAllProjects(),
  ]);
  const whatsappUrl = getWhatsAppUrl(
    "Hello Gary Production, I would like to discuss a project."
  );

  return (
    <>
      {/* 01. Intro (<3s, skippable, first visit only) */}
      <OpeningSequence />

      {/* 02. Hero (Black) */}
      <section className="border-b border-[#C7C9CC]/20 bg-[#000000]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C7C9CC]">
              Gary Production // Independent Technology Studio
            </p>
            <h1 className="chrome-text mt-5 font-editorial text-4xl font-extrabold leading-[0.95] tracking-[-0.02em] uppercase sm:text-6xl lg:text-7xl">
              WE TURN AMBITIOUS IDEAS INTO DIGITAL REALITY.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#C7C9CC] sm:text-lg">
              We combine intelligent engineering, product thinking and
              exceptional digital experiences to build technology that moves
              businesses forward.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <MetallicButton href="/work" variant="chrome">
                View work
                <ArrowUpRight className="h-4 w-4" />
              </MetallicButton>
              <MetallicButton href="/contact" variant="outline">
                Contact
              </MetallicButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              data-orbit-anchor
              data-orbit-key="hero"
              data-orbit-tint="#FFFFFF"
              aria-hidden="true"
              className="mx-auto h-[260px] w-full max-w-[360px] sm:h-[340px] lg:h-[420px] lg:max-w-none"
            />
          </div>
        </div>
      </section>

      {/* 03. Showreel (White) */}
      <section className="border-b border-[#C7C9CC]/30 bg-[#FFFFFF] py-20 text-[#000000]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5E6064]">
              02 // Showreel
            </p>
            <div
              data-orbit-anchor
              data-orbit-key="default"
              data-orbit-tint="#C7C9CC"
              aria-hidden="true"
              className="h-14 w-14"
            />
          </div>
          <ShowreelPlayer src="/videos/gary-production-title-reel.mp4" />
        </div>
      </section>

      {/* 04. Selected Work (Black) */}
      <section className="border-b border-[#C7C9CC]/20 bg-[#000000] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7C9CC]">
                03 // Selected Work
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-4xl">
                Featured Case Studies
              </h2>
            </div>
            <Link
              href="/work"
              className="font-mono text-xs uppercase tracking-[0.14em] text-[#C7C9CC] hover:text-[#FFFFFF]"
            >
              Complete Archive ({allProjects.length}) →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.slice(0, 6).map((project) => (
              <MetallicCard key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#C7C9CC]">
                      <span>{project.primaryCategory}</span>
                      <span>{project.status}</span>
                    </div>
                    <h3 className="mt-4 font-editorial text-2xl font-bold text-[#FFFFFF]">
                      {project.customTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C7C9CC]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#C7C9CC]/20 pt-4 font-mono text-xs text-[#C7C9CC]">
                    <span>{project.technologies.slice(0, 2).join(" · ")}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FFFFFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </MetallicCard>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Services (White) */}
      <section className="border-b border-[#C7C9CC]/30 bg-[#FFFFFF] py-20 text-[#000000]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5E6064]">
                04 // Services
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold uppercase sm:text-4xl">
                Capabilities
              </h2>
            </div>
            <div
              data-orbit-anchor
              data-orbit-key="services"
              data-orbit-tint="#C7C9CC"
              aria-hidden="true"
              className="hidden h-20 w-20 sm:block"
            />
          </div>

          <ul className="mt-10 divide-y divide-[#C7C9CC] border-t border-b border-[#C7C9CC]">
            {SERVICES.map((s) => (
              <li
                key={s.num}
                className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-[#5E6064]">{s.num}</span>
                  <h3 className="font-editorial text-xl font-bold">{s.title}</h3>
                </div>
                <p className="max-w-md text-sm text-[#5E6064]">{s.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 06. Clients (Pearl) — rendered only when verified logos exist */}
      {CLIENT_LOGOS.length > 0 && (
        <section className="border-b border-[#C7C9CC]/30 bg-[#F4F5F6] py-16 text-[#000000]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5E6064]">
              05 // Clients
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={client.name}
                  className="flex items-center justify-center border border-[#C7C9CC] bg-[#FFFFFF] p-4 font-mono text-xs uppercase text-[#000000]"
                >
                  {client.name}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 07. Testimonials (Black) — rendered only when approved quotes exist */}
      {TESTIMONIALS.length > 0 && (
        <section className="border-b border-[#C7C9CC]/20 bg-[#000000] py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7C9CC]">
              06 // Testimonials
            </p>
            <blockquote className="mt-6 font-editorial text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
              &ldquo;{TESTIMONIALS[0].quote}&rdquo;
            </blockquote>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-[#C7C9CC]">
              {TESTIMONIALS[0].name} — {TESTIMONIALS[0].role}, {TESTIMONIALS[0].company}
            </p>
          </div>
        </section>
      )}

      {/* 08. Contact (White) */}
      <section className="bg-[#FFFFFF] py-24 text-[#000000]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5E6064]">
              07 // Contact
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-extrabold uppercase sm:text-6xl">
              Start a Project
            </h2>
            <p className="mt-4 max-w-lg text-base text-[#5E6064]">
              Have an ambitious web platform, AI system, or mobile product in
              mind? Let&apos;s scope and engineer it together.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#000000] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]"
              >
                Open Enquiry Form <ArrowUpRight className="h-4 w-4" />
              </Link>
              {whatsappUrl && (
                <MetallicButton href={whatsappUrl} external variant="outline">
                  WhatsApp Direct
                </MetallicButton>
              )}
            </div>
          </div>

          <div
            data-orbit-anchor
            data-orbit-key="contact"
            data-orbit-tint="#FFFFFF"
            aria-hidden="true"
            className="mx-auto h-44 w-44 shrink-0 lg:mx-0 lg:h-56 lg:w-56"
          />
        </div>
      </section>
    </>
  );
}
