# GARY PRODUCTION — Design System

## Color Palette
- **Graphite Black (Primary Surface):** `#0B0C0E`
- **Near-Black (Elevated Surface):** `#131519`
- **Charcoal Border:** `#22252B`
- **Warm White (Primary Ink):** `#F4F3EF`
- **Brushed Silver (Secondary Ink):** `#9CA3AF`
- **Electric Lime (Restrained Accent):** `#C8FF00`

## Typography
- **Display / Headings:** `Syne` (700, 800) — tight tracking (`-0.03em`), uppercase editorial headlines.
- **Body / UI:** `Plus Jakarta Sans` (400, 500, 600) — high legibility, clean proportions.
- **Technical / Metadata:** `JetBrains Mono` (400, 500) — indices, timestamps, tech stacks, status badges.

## Motion & Interaction Principles
- **60 FPS Target:** GPU-composited transforms (`transform`, `opacity`) only.
- **Reduced Motion:** Full support for `prefers-reduced-motion: reduce`.
- **3D Discipline:** Three.js canvas is dynamically imported (`ssr: false`), gated by `IntersectionObserver`, and pauses its `requestAnimationFrame` loop when off-screen.
- **Accessibility:** Minimum 4.5:1 contrast, 44×44px touch targets on interactive controls, visible `:focus-visible` rings in electric lime.
