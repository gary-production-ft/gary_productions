<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:000000,45:18181B,100:3F3F46&height=240&section=header&text=GARY%20PRODUCTION&fontSize=56&fontColor=FFFFFF&fontAlignY=38&desc=WE%20TURN%20AMBITIOUS%20IDEAS%20INTO%20DIGITAL%20REALITY&descSize=16&descAlignY=58&descColor=C7C9CC&animation=fadeIn" width="100%" alt="Gary Production Banner" />
</div>

<div align="center">
  <a href="https://github.com/gary-production-ft/gary_productions">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=19&duration=2800&pause=900&color=FFFFFF&background=00000000&center=true&vCenter=true&width=760&lines=Independent+Technology+%26+Digital+Product+Studio;GP+ORBIT+%E2%80%94+Liquid-Chrome+3D+WebGL+Companion;28+Public+Repositories+Synced+Server-Side;Polished+Silver+%C2%B7+Obsidian+Black+%C2%B7+Editorial+Craft" alt="Gary Production Typing Tagline" />
  </a>
</div>

<p align="center">
  <a href="https://gary-productions.vercel.app/"><img src="https://img.shields.io/badge/LIVE_SITE-GARY_PRODUCTIONS-FFFFFF?style=for-the-badge&logo=vercel&logoColor=000000&labelColor=000000" alt="Live Site" /></a>
  <a href="#-live-flagship-deployments"><img src="https://img.shields.io/badge/LIVE_WORK-EXPLORE-C7C9CC?style=for-the-badge&labelColor=000000" alt="Explore Live Work" /></a>
  <a href="#-system-architecture"><img src="https://img.shields.io/badge/ARCHITECTURE-NEXT.JS_16-5E6064?style=for-the-badge&labelColor=000000" alt="Architecture" /></a>
  <a href="#-metallic-design-system"><img src="https://img.shields.io/badge/UI_SYSTEM-CHROME_%26_BOUNCE-000000?style=for-the-badge&labelColor=000000" alt="Metallic UI" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5.3-000000?style=flat-square&logo=nextdotjs&logoColor=FFFFFF" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-000000?style=flat-square&logo=typescript&logoColor=C7C9CC" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Three.js-0.187.0-000000?style=flat-square&logo=threedotjs&logoColor=FFFFFF" alt="Three.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-000000?style=flat-square&logo=tailwindcss&logoColor=C7C9CC" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Motion-Spring_Physics-000000?style=flat-square" alt="Motion" />
</p>

---

## ✦ What Makes This Studio Platform Different

> **"We combine intelligent engineering, product thinking and exceptional digital experiences to build technology that moves businesses forward."**

| Pillar | Engineering Implementation |
| :--- | :--- |
| **GP ORBIT (3D Companion)** | Single persistent Three.js `<canvas>` using `PMREMGenerator` + `RoomEnvironment` studio reflections, `MeshPhysicalMaterial` (`metalness: 1.0`, `clearcoat: 1.0`), bubble-bouncy spring physics, and automatic 15 fps idle throttling after 3s. |
| **Metallic UI System** | Shared spring tokens (`stiffness: 300, damping: 18, mass: 0.8`), `4°` pointer-tilt `MetallicCard`, light-sweep `MetallicButton`, and `prefers-reduced-motion` compliance. |
| **GitHub Ingestion Engine** | Server-side REST synchronization of all **28 public repositories** from `gary-production-ft` with 1-hour ISR revalidation and curated overrides. |
| **Security & Performance** | Honeypot + rate-limited `/api/contact` (`AbortSignal.timeout(8000)`), `preload="none"` viewport-gated Showreel, and zero exposed secrets. |

---

## 🚀 Live Flagship Deployments

| Project | Category | Stack | Live Link |
| :--- | :--- | :--- | :--- |
| **Sidhivinayak Jewellers** | Business & Commerce | `TypeScript` · `Next.js` · `Tailwind` | [aathvinayakjwellers.vercel.app ↗](https://aathvinayakjwellers.vercel.app) |
| **Atelier Coat** | Business & Commerce | `TypeScript` · `React` · `Tailwind` | [client-flame-nu-12.vercel.app ↗](https://client-flame-nu-12.vercel.app) |
| **The Art of Coffee** | 3D Digital Experience | `TypeScript` · `Three.js` · `React` | [artofcoffee-iota.vercel.app ↗](https://artofcoffee-iota.vercel.app) |
| **Grill Craft Co.** | Hospitality | `JavaScript` · `React` · `CSS` | [grillcraftco.vercel.app ↗](https://grillcraftco.vercel.app) |
| **Code Roaster** | Developer Tools | `TypeScript` · `Next.js` · `AI` | [devfest-psi.vercel.app ↗](https://devfest-psi.vercel.app) |

---

## 🎨 Metallic Design System

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Obsidian Black** | `#000000` | Primary editorial canvas & dark sections |
| **Pure White** | `#FFFFFF` | High-contrast ink & alternating light sections |
| **Brushed Silver** | `#C7C9CC` | Borders, dividers, secondary ink, chrome highlights |
| **Graphite** | `#5E6064` | Secondary typography on light surfaces |
| **Pearl** | `#F4F5F6` | Soft light-section surface |

---

## ⚡ System Architecture

<details>
<summary><strong>Click to expand Route Map & Data Flow</strong></summary>

```text
GitHub REST API (gary-production-ft)
   │  (ISR revalidate: 3600s + static fallback)
   ▼
src/lib/github.ts ──► src/data/project-overrides.ts (28 Public Repos)
   │
   ├──► /               Editorial Story (Intro, 3D Hero, Showreel, Work, Services, Contact)
   ├──► /work           Searchable Archive (URL-synced category, tech & status filters)
   ├──► /work/[slug]    28 Individual Case Studies
   ├──► /services       Studio Capabilities
   ├──► /lab            Interactive Waveform Synthesizer & Experiments
   ├──► /studio         Philosophy & Engineering Standards
   └──► /contact        Validated Form (/api/contact) + Configurable WhatsApp
```

</details>

<details>
<summary><strong>🛠 Quick Start & Local Development (Click to Expand)</strong></summary>

```bash
git clone https://github.com/gary-production-ft/gary_productions.git
cd gary_productions
npm install
npm run dev
```

Optional `.env.local` variables:
```env
GITHUB_TOKEN=ghp_...
CONTACT_WEBHOOK_URL=https://...
```

</details>

---

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:3F3F46,50:18181B,100:000000&height=110&section=footer" width="100%" alt="Gary Production Footer" />
</div>
