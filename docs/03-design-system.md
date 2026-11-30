# 03 — Design System (v2, revised 2026-11-30 after Stage 03 review)

## Direction: "Modern Glass Automotive"
- The billboards were **only a source of facts + brand colors**. Do NOT imitate their layout, angled cuts, speed stripes or busy poster style.
- Target feel: premium, soft, fluid, airy — modern product sites (Apple, Tesla, Linear, Vercel, Arc) applied to automotive. Dark navy canvas, **frosted-glass surfaces**, soft rounded shapes, red used sparingly as light/glow and for the primary CTA.
- Mobile is the primary canvas (360–430px). Every section must look designed for a phone, not shrunk from desktop.

## Tokens (CSS variables in `web/src/styles/global.css` via `@theme`)
| Token | Value | Use |
|---|---|---|
| `--color-navy-950` | `#0A0B2E` | page background |
| `--color-navy-900` | `#12133F` | deep sections |
| `--color-navy-800` | `#1F1D5E` | brand navy |
| `--color-navy-700` | `#2C2A78` | hover |
| `--color-red-600` | `#E3121E` | brand red: primary CTA, logo |
| `--color-red-500` | `#F0323C` | hover, glows |
| `--color-steel-300` | `#A9ADC8` | secondary text on navy |
| `--color-mist` | `#F4F5FA` | rare light surfaces |
| `--glass-bg` | `rgb(255 255 255 / 0.06)` | glass fill |
| `--glass-bg-strong` | `rgb(255 255 255 / 0.10)` | header, menu sheet, active |
| `--glass-border` | `rgb(255 255 255 / 0.12)` | 1px hairline |
| `--glass-highlight` | `inset 0 1px 0 rgb(255 255 255 / 0.10)` | top inner light |
| `--glass-blur` | `16px` (`10px` for repeated list items on mobile) | `backdrop-filter: blur() saturate(140%)` |
| `--radius-sm` | `12px` | inputs, small chips |
| `--radius-md` | `18px` | buttons |
| `--radius-lg` | `24px` | cards |
| `--radius-xl` | `32px` | hero panels, sheets |
| `--radius-pill` | `999px` | badges, tabs |
| `--shadow-glow-red` | `0 10px 40px -10px rgb(227 18 30 / 0.55)` | primary CTA, featured card |

**Shape rule:** all corners soft and rounded on every side. No clip-path cuts, no sharp/angled corners anywhere.
**Glass rule (revised in Stage 03c):** `backdrop-filter` is allowed ONLY on fixed overlays: header, mobile menu sheet, sticky CTA bar and the menu backdrop (`.glass-blur`, with a solid fallback via `@supports not`). Cards, tiles, pills, chips, form fields are faux glass (`.glass`: vertical white gradient .08 to .03, 1px `--glass-border`, top highlight, no blur) and never nest glass inside glass. Hover animates only `transform`, `opacity` and `border-color` (150 to 200ms); glows live inside the card (`isolation:isolate; overflow:hidden`, an `::after` radial gradient faded by opacity) so nothing bleeds onto neighbours. No `filter` blurs on large decorative elements (use radial gradients). No scroll-reveal or entrance animation: content is visible immediately.

## Background
Layered, soft and alive (CSS only): navy-950 base + 2–3 large blurred radial "light blobs" (navy-700 and low-opacity red) placed per section + very subtle grain (tiny inline SVG noise). No diagonal stripes.

## Typography
- Font: **Estedad** (OFL, variable), chosen in Stage 01 (D11). Readex Pro fallback only.
- Scale (`clamp()`): display 38→68, h1 32→54, h2 26→40, h3 19→24, body 16→17, small 14. Body line-height 1.9, headings 1.3, heading weight 800–900. Section spacing on mobile 72–96px.
- `ALBORZ AUTO` tracking 0.3em; other Latin normal.
- **Copy rule: never use dashes (— – or " - ") as separators in any text** (titles, descriptions, meta, alt, eyebrows). Use a comma, «:», or split into two lines.

## Components (all glass + soft radius)
Container, Section, GlassCard, Button (primary = solid red + glow; secondary = glass; ghost = text + arrow), Badge (glass pill), Logo, BrandLogo (white mono), Icon, CarCard, EquipmentCard, ServiceCard, StepList, FaqList, CtaBand, Breadcrumbs, ImageSlot, Todo, Header (glass, sticky, compacts on scroll), MobileMenu (glass sheet), StickyCta (glass bar), Footer, SeoHead, ContactForm, Carousel (Embla).

## Carousels (Embla)
- `embla-carousel` + `embla-carousel-auto-scroll` (logos) + `embla-carousel-autoplay` (optional). Tiny, framework-agnostic, native touch/drag, supports RTL (`direction: 'rtl'`). Verify API in official docs before use.
- Touch swipe on mobile, mouse drag on desktop, **no visible scrollbars**, prev/next glass buttons only on ≥768px.
- Brand logo strip: continuous auto-scroll, pauses on touch/hover, swipeable, loops.
- Models carousel: swipe with snap, next card peeks (~82% card width on mobile), loop.
- Reduced motion: no auto-scroll.

## Motion
Soft: 250–450ms, `cubic-bezier(.22,1,.36,1)`. Fade+rise on scroll, hover lift on cards (desktop), press scale .98 on touch. All off under `prefers-reduced-motion`.
