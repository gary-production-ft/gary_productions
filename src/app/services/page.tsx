import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-stack engineering, AI/ML systems, Flutter mobile apps, SaaS platforms, and interactive digital experiences by Gary Production.",
};

const SERVICES = [
  {
    code: "01",
    title: "Custom Websites & Web Applications",
    desc: "Next.js, TypeScript, and React applications built with editorial precision, fast edge delivery, and clean component architecture.",
    deliverables: ["Marketing & Brand Flagships", "Full-Stack Web Apps", "Design Systems"],
  },
  {
    code: "02",
    title: "AI, Machine Learning & Computer Vision",
    desc: "Applied ML pipelines, intelligent matching systems, and data-driven automation tailored to real operational workflows.",
    deliverables: ["Predictive Modeling", "AI Matching & Search", "Data Pipelines"],
  },
  {
    code: "03",
    title: "Flutter & Cross-Platform Mobile",
    desc: "High-performance Android and iOS applications built with Dart and Flutter for commerce, field operations, and consumer products.",
    deliverables: ["iOS & Android Builds", "Offline-First Workflows", "API Integration"],
  },
  {
    code: "04",
    title: "SaaS & Business Platforms",
    desc: "Multi-tenant dashboards, role-based access control, and scalable backend systems engineered for reliability.",
    deliverables: ["Admin & Analytics Dashboards", "Auth & Billing Flows", "REST / GraphQL APIs"],
  },
  {
    code: "05",
    title: "Workflow Automation & Integrations",
    desc: "Connecting third-party APIs, webhooks, and internal tools to eliminate manual bottlenecks.",
    deliverables: ["API Orchestration", "Webhook Pipelines", "Automated Reporting"],
  },
  {
    code: "06",
    title: "E-Commerce & Interactive 3D",
    desc: "Distinctive digital storefronts and Three.js / WebGL product experiences that elevate brand perception.",
    deliverables: ["Custom Storefronts", "Three.js / WebGL Scenes", "Performance Optimization"],
  },
];

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFFFFF]">
          Capabilities &amp; Engagement
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-[#FFFFFF] uppercase sm:text-5xl">
          Services
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#C7C9CC]">
          We partner with founders, businesses, and teams to design and engineer
          production software from zero to launch.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <div
            key={s.code}
            className="flex flex-col justify-between border border-[#C7C9CC/25] bg-[#0A0A0A] p-6"
          >
            <div>
              <span className="font-mono text-xs text-[#FFFFFF]">{s.code}</span>
              <h2 className="mt-3 font-[family-name:var(--font-syne)] text-xl font-bold text-[#FFFFFF]">
                {s.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C7C9CC]">
                {s.desc}
              </p>
            </div>
            <ul className="mt-6 space-y-1.5 border-t border-[#C7C9CC/25] pt-4 font-mono text-xs text-[#FFFFFF]">
              {s.deliverables.map((d) => (
                <li key={d}>• {d}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-14 border border-[#C7C9CC/25] bg-[#0A0A0A] p-8 sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-[#FFFFFF] uppercase">
            Have a specific scope in mind?
          </h2>
          <p className="mt-2 text-sm text-[#C7C9CC]">
            Share your requirements and we&apos;ll propose a clear technical roadmap.
          </p>
        </div>
        <Link
          href="/contact"
          className="mt-6 inline-flex min-h-[48px] items-center gap-2 bg-[#FFFFFF] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#000000] sm:mt-0"
        >
          Start a Project <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
