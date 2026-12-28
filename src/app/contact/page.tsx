"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/config/site";
import {
  MetallicInput,
  MetallicSelect,
  MetallicTextarea,
} from "@/components/ui/MetallicInput";
import { MetallicButton } from "@/components/ui/MetallicButton";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("Custom Web Application");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const whatsappUrl = getWhatsAppUrl(
    "Hello Gary Production, I would like to discuss a new project."
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, scope, message, companyWebsite }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Delivery failed. Please try again.");
        return;
      }
      setStatus("success");
      setFeedback(data.message ?? "Enquiry delivered.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Your message was kept—please try again.");
    }
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7C9CC]">
        Start a Project
      </p>
      <h1 className="chrome-text mt-3 font-editorial text-4xl font-extrabold tracking-tight uppercase sm:text-5xl">
        Contact Studio
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C7C9CC]">
        Tell us about your product, timeline, and goals. We respond to every
        serious enquiry within 24 hours.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 border border-[#C7C9CC]/25 bg-[#000000] p-6 sm:p-8 lg:col-span-7"
        >
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="companyWebsite">Company Website</label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="name"
              className="block font-mono text-xs uppercase tracking-[0.12em] text-[#C7C9CC]"
            >
              Your Name
            </label>
            <MetallicInput
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
              disabled={status === "submitting"}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="mt-2"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-mono text-xs uppercase tracking-[0.12em] text-[#C7C9CC]"
            >
              Email Address
            </label>
            <MetallicInput
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={160}
              disabled={status === "submitting"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-2"
            />
          </div>

          <div>
            <label
              htmlFor="scope"
              className="block font-mono text-xs uppercase tracking-[0.12em] text-[#C7C9CC]"
            >
              Project Type
            </label>
            <MetallicSelect
              id="scope"
              name="scope"
              disabled={status === "submitting"}
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="mt-2"
            >
              <option>Custom Web Application</option>
              <option>AI / Machine Learning System</option>
              <option>Flutter Mobile Application</option>
              <option>SaaS / Business Platform</option>
              <option>E-Commerce / 3D Experience</option>
            </MetallicSelect>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block font-mono text-xs uppercase tracking-[0.12em] text-[#C7C9CC]"
            >
              Project Details
            </label>
            <MetallicTextarea
              id="message"
              name="message"
              required
              minLength={10}
              maxLength={3000}
              rows={5}
              disabled={status === "submitting"}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share what you are building, key features, and target timeline..."
              className="mt-2"
            />
          </div>

          {status === "success" && (
            <div
              role="status"
              className="flex items-center gap-2 border border-[#FFFFFF]/40 bg-[#FFFFFF]/10 p-3 text-sm text-[#FFFFFF]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="flex items-center gap-2 border border-red-400/50 bg-red-500/10 p-3 text-sm text-red-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{feedback}</span>
            </div>
          )}

          <MetallicButton
            type="submit"
            disabled={status === "submitting"}
            variant="chrome"
            className="w-full"
          >
            {status === "submitting" ? "Sending..." : "Send Project Enquiry"}
          </MetallicButton>
        </form>

        <div className="space-y-6 lg:col-span-5">
          <div className="border border-[#C7C9CC]/25 bg-[#000000] p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFFFFF]">
              Direct Channels
            </h2>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="font-mono text-xs text-[#C7C9CC]">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[#FFFFFF] hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div>
                <p className="font-mono text-xs text-[#C7C9CC]">GitHub</p>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#FFFFFF] hover:underline"
                >
                  github.com/gary-production-ft <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {whatsappUrl && (
            <div className="border border-[#C7C9CC]/30 bg-[#000000] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFFFFF]">
                Prefer Instant Chat?
              </h2>
              <p className="mt-2 text-sm text-[#C7C9CC]">
                Start a direct WhatsApp conversation with a prefilled project
                brief.
              </p>
              <div className="mt-4">
                <MetallicButton href={whatsappUrl} external variant="outline">
                  Open WhatsApp <ArrowUpRight className="h-4 w-4" />
                </MetallicButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
