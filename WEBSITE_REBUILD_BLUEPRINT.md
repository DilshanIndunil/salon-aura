# Complete Website Study, Clone & Production Engineering Playbook

> **How to use this file:** Whenever you want an AI agent to study **any reference website** and build a **100% complete, animation-faithful, zero-UI-issue production web app** from scratch, attach this `.md` file together with your target website URL and fill in the quick brief below.

---

## 0. Project Brief (Fill In When Starting a New Website)

- **Reference Website URL:** `<PASTE_TARGET_URL_HERE>`
- **New Brand Name:** `<YOUR_BRAND_NAME>` *(or keep same niche/structure with custom branding)*
- **Business Location / Currency / Language:** `<e.g. Sri Lanka / LKR / English>`
- **Contact Details (Optional — placeholder if blank):** Hotline / WhatsApp / Email / Socials
- **Preferred Tech Stack:** `Next.js (App Router) + TypeScript + Tailwind CSS` *(default)*
- **Target Workspace Folder:** `<CURRENT_WORKSPACE>`

---

## 1. Non-Negotiable Execution Rules for the AI Agent

1. **NEVER guess styles, layouts, or animations from screenshots alone.** Always inspect the live target website in a real browser AND extract exact CSS (`style.css` / computed styles) and JS (`site.js` / inline scripts) before writing code.
2. **100% Sitemap & Feature Parity.** Build **every single page, dynamic subpage, modal, drawer, filter, search directory, accordion, map, form, and footer/legal link** present on the reference site. Zero placeholder "coming soon" dead links.
3. **100% Motion & Hover Parity.** Extract and replicate **every `@keyframes`, `:hover` transition, pointer interaction, scroll-driven CSS variable, parallax factor, stagger timing, and modal/drawer transition** verbatim.
4. **Bespoke Cohesive Visual Assets.** Generate custom, high-fashion editorial imagery tailored to the exact art direction, lighting, aspect ratios, and text-overlay negative-space needs of every hero, card, collage, and blog post. Zero broken images (`naturalWidth === 0`) and zero reused duplicate photos side-by-side in the same grid.
5. **Mandatory Side-by-Side Live QA Verification.** After building, run a live production build + real Chrome verification (Desktop `1440×900` + Mobile `390×844`) directly comparing the reference site vs the built site, fix **every** P0/P1/P2 visual, metadata, layout, or motion discrepancy, rebuild, and re-verify before delivering.

---

## 2. Phase 1 — Exhaustive Reference Site Study (Before Coding)

Use the browser agent to inspect the reference URL across **Desktop (`1440×900`)** and **Mobile (`390×844`)** and produce a complete technical specification covering 4 areas:

### A. Global Design System Extraction
- Extract exact `:root` CSS variables and computed hex/RGBA colors:
  - Primary brand, secondary accent, dark ink, warm/soft alternating section washes, muted body text, hairline dividers, floating CTA/WhatsApp colors.
  - Exact multi-stop linear/radial gradient scrims on heroes, cards, banners, and closing CTAs.
- Extract typography system:
  - Exact display serif & UI sans-serif families, weights, styles (normal + italic), `clamp()` responsive sizes, line-heights, letter-spacing, eyebrow styles (`uppercase`, tracking, ornament icons), and button styles (sharp rectangular vs rounded pills with circular arrow badges).
- Document global chrome:
  - Top utility announcement bar (desktop vs compact mobile text).
  - Header/Navbar height, transparent hero state vs scrolled sticky glass state, logo color swap (light ↔ brand), active underline behavior, headroom auto-hide scroll threshold, mobile slide-in drawer, and fixed mobile bottom app bar (if present).
  - Footer columns, oversized background watermark motifs, legal disclaimer bar, and floating widgets (WhatsApp / chat / back-to-top).

### B. Complete Sitemap & Section-by-Section Architecture
- Crawl the navbar, dropdowns, homepage links, footer, and XML sitemap (if accessible) to list **every internal route**.
- For **every page**, scroll top-to-bottom and record:
  - Exact section order, background alternation rhythm, and grid geometry (e.g. `12-column 2+3+3 bento`, `60/40 split`, `1.1fr / 0.9fr asymmetric`, `50/50 split`, `3-column hairline grid`).
  - Every interactive feature: live search inputs, category/subcategory filter tabs, "Show All / Show Fewer" pagination, goal-chip jump-and-filter triggers, browser Geolocation "Nearest to Me" Haversine distance sorting, inline expanding map accordions, pre-selected booking modals, pre-selected enquiry dropdowns via URL query params, and video/showreel lightboxes.
  - Exact data counts (e.g., total services, total branches, total articles) so stats, directories, and SEO descriptions match 100%.

### C. Verbatim Code-Level Animation & Hover Extraction (Critical!)
Inspect `document.styleSheets`, theme stylesheets, and theme JS files to extract **exact code mechanics**:
- **Every `@keyframes` block:** e.g. Hero Ken Burns zoom-out (`scale: 1.16 → 1`), floating decorative rings/halos, split-line masked text rise (`translateY(105%) → none`), `fadeUp`, scroll cue pulse, infinite marquee ticker, modal entrance, and native `@view-transition { navigation: auto }`.
- **Every `:hover` & `:focus` rule:**
  - Buttons: color shift, lift (`translateY(-2px)`), elevation shadow, **diagonal glass sheen sweep** (`::after` `skewX(-20deg)` sweeping `-125% → 125%`), and **magnetic pointer pull** using CSS individual `translate` (`dx * 0.18, dy * 0.28`) so it composes cleanly alongside `transform`.
  - Cards: 3D perspective tilt (`perspective(900px) rotateX(-y*3deg) rotateY(x*3deg) translateY(-3px)`), image zoom/rotate (`scale(1.08) rotate(0.3deg)`), elevation shadows, parent-hover child-CTA inversions (e.g. hovering a card flips its inner outline pill button to solid brand fill), and hairline cell tint + lift.
- **Every Scroll-Linked Formula (`requestAnimationFrame`, `{ passive: true }`):**
  - Top scroll progress hairline (`0% → 100%`).
  - Hero scroll-out progress CSS variable (`--hp: 0 → 1`) driving simultaneous hero copy fade + upward glide.
  - Pinned/sticky immersive stages (`200vh+`, `--ip: 0 → 1`) driving simultaneous background zoom-out, dynamic darkening vignette, copy glide, and display `letter-spacing` compression.
  - Element scroll parallax (`data-parallax` factors on desktop `>= 941px`).
- **Every `IntersectionObserver` Trigger:**
  - Staggered reveals (`.reveal → .visible`) with exact threshold/offset.
  - Split-line masked headings (`.split-mask > .split-line`).
  - Rounded-inset `clip-path` image curtain wipes (`inset(5% round 16px) → inset(0)` + inner `img scale: 1.08 → 1`).
  - Scroll-triggered numeric count-up counters (`1600ms` cubic ease-out).

### D. Imagery & Art Direction Inventory
- List every unique image slot needed (heroes, service categories, collages, spotlights, founders/team, business/franchise paths, seasonal offers, blog articles).
- Note exact framing needs: e.g., **dark negative space on the left third** for white hero typography, **headroom clearance (`object-[center_18%]`)** for portraits, and **distinct visuals** per card so adjacent cards never repeat the same photo.

---

## 3. Phase 2 — Project Scaffolding & Visual Asset Generation

### Project Setup
1. Initialize a clean **Next.js (App Router) + TypeScript + Tailwind CSS + Lucide Icons** workspace (`package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`).
2. **Custom SVG Favicon (`src/app/icon.svg`):** Always create a crisp branded SVG favicon so `/favicon.ico` never triggers a `404` console error.
3. **Reliable Font Loading:** Load Google Fonts cleanly via `<link>` in `src/app/layout.tsx` (matching exact display serif + body sans weights & italics) and add `suppressHydrationWarning` on `<html>` (prevents hydration warnings caused by user Chrome extensions).
4. **Accessibility Baseline:** Include `<a href="#main-content" className="skip-link">Skip to content</a>` and `<main id="main-content">`.

### Image Generation Best Practices
- Generate images in **controlled batches of 2–3 parallel calls** (avoids transient API capacity 503 bursts).
- Enforce consistent art direction across all prompts: matching architectural palette, lighting warmth, wardrobe/brand accents, photorealistic editorial look, and **explicitly zero text, zero watermarks, zero logos**.
- Copy all generated assets cleanly into `public/images/<semantic-name>.jpg` and verify file existence and byte sizes.

---

## 4. Phase 3 — Data Architecture, Components & Complete Pages

### Structured TypeScript Data Layer (`src/data/`)
- `brand.ts` — Brand tokens, hotlines, WhatsApp deep-link builder, navigation links, marquee items, and synced company stats.
- `services.ts` (or primary catalog) — Complete structured catalog with categories, subcategories, goal-chip keywords, published pricing, and curated homepage highlights. **Ensure counts match 100% everywhere** (hero, counters, directory count, meta descriptions).
- `locations.ts` — Full branch/location directory with real coordinates (`lat`, `lng`), **Haversine distance helper**, nearest-neighbor finder, Google Maps embed & directions URLs.
- `offers.ts` / `blog.ts` — Full campaign offers, tiered pricing spotlights, and complete long-form editorial articles with categories, read times, key takeaways, and inline booking callouts.

### Reusable Motion Engine (`src/components/MotionPrimitives.tsx`)
Build and wire these core primitives across all pages:
1. `GlobalMotionEngine` — Global fine-pointer magnetic pull (`style.translate`) on every `.btn` and `.pill-btn`, automatically resetting on pointer exit and scroll.
2. `ScrollProgressBar` — `requestAnimationFrame` synced glowing top progress bar.
3. `HeroScrollStage` — Drives `--hp` (`0.000 → 1.000`) on `.home-hero`.
4. `ImmersiveVisionStage` — Drives `--ip` (`0.000 → 1.000`) across sticky `210vh` pinned sections.
5. `SplitHeading` — Masked line-by-line upward reveal with per-line stagger (`0.11s`).
6. `Reveal` — Staggered `translateY(32px) scale(0.985) → none` reveal.
7. `WipeReveal` — Rounded-inset `clip-path` image curtain reveal + `img scale: 1.08 → 1`.
8. `TiltCard` — Live 3D perspective tilt on fine-pointer hover.
9. `ParallaxImage` — Desktop `translate3d` scroll parallax + Ken Burns animation support.
10. `CountUpNumber` — **Renders final target value on SSR/initial HTML** (for SEO & pre-scroll integrity), then animates `0 → target` (`1600ms` cubic ease-out) once scrolled into view.

### Per-Route SEO Metadata Rule
- **Every single route** (including `"use client"` pages via sibling `layout.tsx` metadata exports) MUST have its own unique `<title>` and `<meta name="description">`.
- For dynamic SSG routes (`/locations/[slug]`, `/blog/[slug]`), implement `generateStaticParams()` and clean deduplicated `generateMetadata()` titles.

---

## 5. Phase 4 — Mandatory UI, CSS & Responsive Engineering Safeguards

Apply these exact safeguards during implementation to prevent the most common subtle UI bugs:

1. **Zero Serif Descender Clipping on Masked Split Headings:**
   ```css
   .split-mask {
     display: block;
     overflow: hidden;
     padding-bottom: 0.14em;
     margin-bottom: -0.14em;
   }
   ```
2. **Never Override Tailwind v4 `@layer utilities` Margins:** Do NOT put unlayered `margin: 0;` on utility-decorated heading classes like `.display` or `.lead` (which would break `mt-3`, `mt-5`, etc.).
3. **Zero Right-Edge Dark Strip on Oversized Parallax Backgrounds:** Always set `max-width: none !important;` on `.hero-bg` (`width: 108%; inset: -4%`) so base `img { max-width: 100%; }` never clamps it.
4. **Zero Hover Lag on Staggered Revealed Elements:**
   ```css
   .reveal.visible:hover,
   .reveal.visible > *:hover {
     transition-delay: 0s !important;
   }
   ```
5. **No Double `×` Clear Icons on `<input type="search">`:**
   ```css
   input[type="search"]::-webkit-search-cancel-button,
   input[type="search"]::-webkit-search-decoration {
     -webkit-appearance: none;
     appearance: none;
   }
   ```
6. **Prevent Accordion/Map Expansion from Stretching Neighbor Grid Cards:** Always add `items-start` (`align-items: start`) to multi-column card grids containing expandable inline maps or accordions.
7. **Single-Row Action Pills & Inverted Arch Clearance:**
   - Keep card pill buttons compact (`whitespace-nowrap`, `flex-nowrap`) so primary + secondary pills sit cleanly on ONE row at both `1440px` and `390px`.
   - On bottom-rounded inverted-arch cards (`border-radius: 6px 6px 140px 140px`), add generous bottom/left inner padding (`px-6 pb-8 sm:px-9 sm:pb-10`) so curved edges never graze the bottom button.
8. **Active Parent Nav Highlighting:** Highlight the parent nav link (e.g. `SERVICES`) whenever the user visits any child category route (`/hair`, `/skin`, `/nails`, etc.), and auto-reveal the headroom sticky navbar on keyboard `focusin`.
9. **Mobile Viewport (`390×844`) Hygiene:**
   - Ensure zero horizontal overflow (`scrollWidth <= innerWidth`).
   - Fit top utility bar on one unclipped line (shorter mobile label + tighter letter-spacing `< 640px`).
   - Lift hero scroll cue (`bottom: 74px`) so it sits cleanly above any fixed 5-slot mobile bottom bar.
   - Add `lg:pr-40` clearance on the desktop footer legal bar so floating bottom-right WhatsApp pills never cover footer text.
10. **Full `prefers-reduced-motion: reduce` Support:** Disable Ken Burns, floating animations, marquee scroll, clip-path hides, and scroll transforms cleanly for users preferring reduced motion.

---

## 6. Phase 5 — Mandatory 2-Pass Build & Side-by-Side Live QA Protocol

Before presenting the finished site to the user, ALWAYS execute these steps:

1. **Clean Production Build:** Run `npm run build` and verify **0 TypeScript errors, 0 ESLint errors, and all static/SSG routes generated cleanly**.
2. **Clean Server Startup:** Kill any stale process holding the target port (`3000`), then start `npm run start -- -p 3000`.
3. **Pass 1 — Forensic Side-by-Side Chrome Audit (`Reference URL` vs `http://localhost:3000`):**
   - Compare Desktop (`1440×900`) and Mobile (`390×844`) across Homepage + every inner page.
   - Actively test:
     - All interactive filters, search queries, goal chips, "Nearest to Me", inline map expand, pre-selected booking modal, pre-selected franchise/contact form, video/film modal, and mobile slide-in drawer.
     - Live CSS/DOM inspection of animations (`--hp` on scroll, `--ip` through pinned sections, Ken Burns running, `.wipe → .wipe.in`, magnetic `style.translate`, 3D tilt `style.transform`, diagonal sheen `::after`, card hover lifts & button flips, glowing scroll progress bar).
     - Asset health: **0 broken images**, **0 404 requests**, **0 application console errors**, **unique `<title>` on every page**.
4. **Pass 2 — Fix & Re-Verify:** Fix every P0, P1, and P2 finding, re-run `npm run build`, cleanly restart port `3000`, and run a final Chrome verification confirming **100% PASS** with zero regressions.

---

## 7. Quick Copy-Paste Prompt for Future Projects

Whenever you want to reuse this playbook for a brand-new website, just attach `WEBSITE_REBUILD_BLUEPRINT.md` and send:

```text
Attached WEBSITE_REBUILD_BLUEPRINT.md eke thiyena complete 5-phase engineering playbook eka 100% follow karala,
me reference website eka: <PASTE_TARGET_URL_HERE>
new brand name: <YOUR_BRAND_NAME>
saha current workspace eke Next.js + TypeScript + Tailwind CSS walin 100% complete site ekak build karanna.

Every single page, exact CSS & JS animations, mouse hover effects, scroll effects, bespoke generated images,
SEO metadata, desktop + mobile responsive polish, saha live Chrome side-by-side QA verification okkoma karala
zero UI issues ekka production-ready site ekak denna.
```
