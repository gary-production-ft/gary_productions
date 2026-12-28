<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:000000,50:141417,100:27272A&height=220&section=header&text=GARY%20PRODUCTION&fontSize=52&fontColor=FFFFFF&fontAlignY=38&desc=WE%20TURN%20AMBITIOUS%20IDEAS%20INTO%20DIGITAL%20REALITY&descSize=16&descAlignY=58&descColor=C7C9CC&animation=fadeIn" width="100%" alt="Gary Production Header" />
</div>

<div align="center">
  <a href="https://github.com/gary-production-ft/gary_productions">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=3200&pause=1000&color=FFFFFF&background=00000000&center=true&vCenter=true&width=720&lines=Independent+Technology+%26+Digital+Product+Studio;Liquid-Chrome+3D+Companion+%E2%80%94+GP+ORBIT;28+Public+Repositories+Synchronized+Server-Side;Next.js+16+%C2%B7+TypeScript+%C2%B7+Three.js+%C2%B7+Tailwind+CSS" alt="Animated Studio Tagline" />
  </a>
</div>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5.3-000000?style=for-the-badge&logo=nextdotjs&logoColor=FFFFFF" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-000000?style=for-the-badge&logo=typescript&logoColor=C7C9CC" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Three.js-0.187.0-000000?style=for-the-badge&logo=threedotjs&logoColor=FFFFFF" alt="Three.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-000000?style=for-the-badge&logo=tailwindcss&logoColor=C7C9CC" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Motion-Spring_Physics-000000?style=for-the-badge" alt="Motion" />
</p>

---

## ✦ Overview

Official company website and interactive project portfolio for **GARY PRODUCTION** — an independent technology and digital product studio engineering AI/ML systems, full-stack web platforms, Flutter mobile apps, SaaS products, and interactive 3D experiences.

### Core Highlights
- **GP ORBIT (Liquid-Chrome 3D Companion):** Single persistent Three.js `<canvas>` with `RoomEnvironment` studio reflections, bubble-bouncy spring physics, pointer-reactive rotation, and idle throttling (drops to ~15 fps after 3s of inactivity; pauses when hidden/off-screen).
- **Metallic UI System:** Polished silver, black, and white design tokens (`#000000`, `#FFFFFF`, `#C7C9CC`, `#5E6064`, `#F4F5F6`), chrome-gradient headings, `4°` pointer-tilt `MetallicCard`, `MetallicButton` with light-sweep hover, and `prefers-reduced-motion` support.
- **Server-Side GitHub Engine:** Synchronizes all **28 public repositories** from `gary-production-ft` via the GitHub REST API with 1-hour ISR revalidation and curated overrides.

---

<details>
<summary><strong>⚡ Interactive Architecture & Route Map (Click to Expand)</strong></summary>

| Route | Purpose | Key Features |
| --- | --- | --- |
| `/` | Editorial Homepage | Skippable GP intro, 3D Orbit Hero, Showreel, Selected Work, Services, Contact |
| `/work` | Complete Project Archive | Instant search, URL-synced category/tech/status filters across 28 repos |
| `/work/[slug]` | Case Study Pages | Problem, solution, architecture, verified outcomes, next-project nav |
| `/services` | Studio Capabilities | AI/ML, Web, Flutter Mobile, SaaS, Automation, 3D Experiences |
| `/lab` | Digital Laboratory | Real-time interactive waveform synthesizer & experimental builds |
| `/studio` | Studio Philosophy | Engineering principles, core stack, and workflow |
| `/contact` | Project Enquiry | Validated `/api/contact` with honeypot, rate limiting & WhatsApp config |

</details>

<details>
<summary><strong>🛠 Local Development & Deployment (Click to Expand)</strong></summary>

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm run dev

# 3. Verify lint & production build
npm run lint
npm run build
```

Optional `.env.local` variables:
- `GITHUB_TOKEN` — Increases GitHub REST API rate limit from 60 to 5,000 req/hr.
- `CONTACT_WEBHOOK_URL` — Server-side webhook for `/api/contact` submissions.

</details>

---

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:27272A,50:141417,100:000000&height=110&section=footer" width="100%" alt="Gary Production Footer" />
</div>
