# 03 — Design System

## Direction: "Premium Motorsport Workshop"
Dark navy canvas + precise red accents + diagonal "speed stripes" taken straight from the client's billboards — but executed with the restraint of global premium automotive sites.
Reference patterns (do NOT fetch these sites; patterns are summarized here):
- **Porsche / Porsche Service**: huge confident headlines, generous whitespace, thin dividers, model names as typographic objects.
- **Mercedes-AMG / BMW M**: dark UI, single accent color, full-bleed imagery, angled cut shapes.
- **Tesla service / Apple**: one idea per section, short copy, large CTA buttons.
- **Firestone / Midas (US service chains)**: service grid with icons, trust strip, "book appointment" always reachable, local SEO blocks (hours/address).
Translate to RTL: everything mirrors (stripes slant toward the left-top, arrows point left for "forward").

## Tokens (CSS variables in `web/src/styles/global.css`, exposed to Tailwind v4 via `@theme`)
| Token | Value (refine in Stage 1 from pixel sampling) | Use |
|---|---|---|
| `--color-navy-950` | `#0D0C2B` | page background (darkest) |
| `--color-navy-900` | `#16154A` | sections |
| `--color-navy-800` | `#1F1D5E` | brand navy (billboard) / cards |
| `--color-navy-700` | `#2C2A78` | borders, hover |
| `--color-red-600` | `#E3121E` | brand red: logo, CTA bg, stripes |
| `--color-red-500` | `#F0323C` | hover / red text on navy (check contrast) |
| `--color-ink` | `#0B0B14` | text on light sections |
| `--color-mist` | `#F4F5FA` | light sections bg |
| `--color-steel-300` | `#A9ADC8` | secondary text on navy |
| `--radius-card` | `14px` | cards (billboards use sharp+angled: combine with clip-path cuts) |
| `--cut` | `clip-path: polygon(…)` 12px corner cut | signature "angled corner" on buttons/cards |
Mode: **dark-first** (navy). Light `mist` sections allowed to break rhythm (e.g., services, FAQ).

## Typography
- Decision path (Stage 1 builds `/dev/fonts` specimen to confirm):
  Rule: **free/OFL fonts only** (Sajjad: no paid fonts now). Target look = *Peyda* (geometric, bold, round bowls, like the billboards) — Peyda itself is commercial-only, so NOT used.
  1. **Default**: *Readex Pro* (OFL, variable 160–700; geometric "techy" Arabic-script + matching Latin from Lexend — perfect for mixing «تیگو ۸ پرو» with "Tiggo 8 Pro"). Must verify Persian glyphs (پ چ ژ گ ک ی) and Persian digits.
  2. **Alternative**: *Estedad* (OFL, variable, Persian-native geometric — closest free shape to Peyda in bold weights; use as primary if Readex Pro fails the Persian check).
  3. Optional display accent for 1–2 big numbers/badges only: *Lalezar* (OFL) — only if it looks right in the specimen; otherwise skip.
  Not using: Vazirmatn (client finds it dry) — keep only as system fallback in the font stack.
- Font stack: `"Estedad", "Readex Pro", "Vazirmatn", Tahoma, sans-serif` (Stage 01 verdict: Estedad primary, see DECISIONS D11). Self-host woff2 in `web/public/fonts/`.
- Scale (mobile → desktop, `clamp()`): display 36→64, h1 30→52, h2 24→38, h3 19→24, body 16→17, small 14. Line-height Persian body 1.9, headings 1.35. Never letter-space Persian; `ALBORZ AUTO` Latin uses `tracking-[0.3em]`.

## Signature visual elements
1. **Speed stripes**: 2–3 parallel red diagonal bars (CSS gradients / SVG), used in hero, section dividers, CTA band.
2. **Angled cut corners** on buttons/cards (clip-path).
3. **Red glow**: subtle `box-shadow`/radial gradient behind featured equipment (neon garage feel from billboards).
4. **Brand logos**: official logos, normalized: same visual height (optical sizing per logo via a `scale` field in brands.ts), centered in equal tiles. On navy: monochrome white (`filter: brightness(0) invert(1)` or a white SVG variant); on light tiles / hover: original colors. Cards also show the model name large in Latin (e.g., "H6") with Persian name small.
5. Icons: one consistent inline-SVG set, 1.75px stroke, 24px grid (draw simple custom ones or copy MIT-licensed Lucide/Tabler paths into `src/components/icons/`; record license in DECISIONS).

## Components (build once, reuse)
Container, Section(tone: navy|deep|mist), Button(variant: primary|ghost|outline, size), Badge, Stripes, Logo(variant: full|mark|mono), Icon, Card, EquipmentCard, ServiceCard, BrandCard, StepList, StatGrid, FaqList, CtaBand, Breadcrumbs, ImageSlot, Todo, Header, MobileMenu, StickyCta, Footer, SeoHead, ContactForm.

## Motion
CSS-only: fade/slide-in on scroll via `@starting-style`/`animation-timeline: view()` where supported, else static. Durations 200–400ms. All disabled under `prefers-reduced-motion`.
