# Master End-to-End Website Study, Iterative Parity Refinement, Proactive Upgrades & Live Deployment Playbook (v2.1)

> **How to use this file for ANY future project:**
> You ONLY need to provide **2 things** together with this `.md` file:
> 1. **Reference Website URL** (the design/animation inspiration site)
> 2. **Your New Business Details** (Business Name, City/Country, and any extra notes/services/colors you want)
>
> The AI agent will read this playbook and automatically handle **everything end-to-end**: deep visual + code-level animation extraction, real business web research, elevated luxury color theming, bespoke desktop + portrait-mobile imagery, full Next.js TypeScript development, 4-viewport Chrome QA (`375px` / `390px` / `768px` / `1440px`), GitHub repository creation & push, and live Vercel production deployment.

---

## 0. Minimal Input Brief (Fill In Only What You Have)

- **Reference Website URL:** `<PASTE_REFERENCE_URL_HERE>`
- **New Business Name & Location:** `<e.g. Salon Aura — Kurunegala, Sri Lanka>`
- **Business Niche / Extra Info (Optional):** `<e.g. Unisex Salon, Bridal & Beauty Academy / specific services, courses, or printed prices if you have them>`
- **Color Palette Preference (Optional):** `<Leave blank to let the agent design an elevated, niche-matched luxury palette — or specify exact colors>`
- **Deploy to GitHub & Vercel?** `Yes` *(default — creates repo, pushes code, deploys live to Vercel)*
- **Tech Stack:** `Next.js (App Router) + TypeScript + Tailwind CSS + Lucide Icons` *(default)*

---

## 1. Non-Negotiable Core Rules for the AI Agent

1. **NEVER guess CSS, layouts, or animations from screenshots alone.** Inspect the live reference URL in Chrome AND extract exact stylesheet rules (`style.css` / computed styles) and JS motion code (`site.js` / inline scripts) before writing code.
2. **Real Business Research First.** Search the web for the user's target business (address, branches, phone/WhatsApp, hours, services/academy, social presence, Google Maps coordinates) and integrate all verified real facts into the site. Clearly tell the user at the end which facts came from real search results vs which fields used clean placeholders (e.g., if printed prices/email weren't publicly listed).
3. **100% Sitemap, Animation & Mouse-Hover Parity.** Replicate **every single page, dynamic subpage, modal, drawer, filter, search directory, accordion, map, form, `@keyframes`, `:hover` effect, pointer interaction, and scroll-driven CSS variable** from the reference site — zero placeholder dead links.
4. **Desktop + Portrait-Mobile Art Direction.** Generate cohesive bespoke photography for **both desktop landscape AND mobile `3:4` portrait heroes/key cards** so mobile phones never slice faces or overlay text across eyes.
5. **Iterative Reference Re-Study Loop (Zero-Gap Parity).** Do NOT study the reference site only once at the beginning. After building the new site, **repeatedly re-open and re-study the live reference website side-by-side** against the built site (Layout, Visual Polish, Exact CSS/JS Animations & Mouse Hovers, and Mobile `375px`/`390px`/`768px`) across multiple audit-and-fix passes until **zero parity gaps or UI bugs remain**.
6. **Proactive "Better-Than-Reference" Upgrades.** Beyond matching 100% of the reference site, proactively evaluate what genuine UX, visual, accessibility, or business-specific upgrades (e.g., an elevated color palette, bespoke `3:4` mobile portrait heroes, dedicated pages for extra business offerings found via Google search like an Academy/Courses page, custom editorial `404`, Back-to-Top, WCAG `40px+` touch targets, OpenGraph social cards) will make the new website **even stronger than the reference** — without adding clutter or breaking visual elegance.
7. **Full Delivery Pipeline.** Initialize Git with clean `.gitignore`, create a GitHub repository, push to `main`, deploy to Vercel Production, and verify the live `.vercel.app` URL returns **HTTP 200** with **0 console errors**.

---

## 2. Phase 1 — Deep Reference Study + Real Business Research

### A. Exhaustive Reference Website Study (Browser Agent)
Inspect the reference URL at Desktop (`1440×900`) and Mobile (`390×844`) and extract:
1. **Design System Tokens:** Exact `:root` variables, color hierarchy, typography families/weights/italics/`clamp()` scale, eyebrow styles, button geometry (sharp CTAs vs rounded pill buttons with arrow circles), card arch radii, gradients, scrims, shadows, header/topbar/drawer/bottom-bar behavior, and footer layout.
2. **Complete Sitemap & Section Blueprint:** Crawl navbar, dropdowns, homepage buttons, footer, and XML sitemap to map **every internal route** and section-by-section grid geometry (e.g., `12-column 2+3+3 bento`, `60/40`, `1.1fr / 0.9fr`, `50/50`, `3-col hairline grids`), plus all interactive tools (search, filters, goal chips, geolocation "Nearest to Me", inline map accordions, booking/enquiry modals).
3. **Verbatim Code-Level Motion & Hover Extraction:** Read live `document.styleSheets` / `style.css` / `site.js` to capture:
   - Every `@keyframes` block (Ken Burns hero zoom-out, floating orbital/ambient rings, `fadeUp`, masked `lineUp`, scroll cue pulse, infinite marquee, modal entrance, native `@view-transition { navigation: auto }`).
   - Every `:hover` & `:focus` rule: button fill shifts, `-2px` lift, elevation shadow, **diagonal glass sheen sweep (`::after` `skewX(-20deg)`)**, **magnetic pointer pull (`style.translate` using `(dx*0.18, dy*0.28)`)**, **3D perspective card tilt (`perspective(900px) rotateX(-y*3deg) rotateY(x*3deg) translateY(-3px)`)**, card image zoom+rotate (`scale(1.08) rotate(0.3deg)`), parent-hover child-CTA inversion (hovering a card flips its inner outline pill button to solid brand fill), hairline cell wash + lift.
   - Every `requestAnimationFrame` scroll-driven formula: top glowing scroll progress bar, hero scroll-out (`--hp: 0 → 1` fading + gliding copy upward), pinned immersive sticky stage (`210vh`, `--ip: 0 → 1` driving simultaneous bg zoom-out `1.28→1`, dynamic darkening vignette, copy glide, and monumental `letter-spacing` compression `+0.08em→-0.02em`), desktop parallax factors, and `IntersectionObserver` triggers (staggered `.reveal`, split-line `.split-mask`, rounded-inset `clip-path` `.wipe → .wipe.in` image curtains, and `1600ms` cubic ease-out SSR-safe counters).

### B. Real Target Business Discovery (`search_web`)
Search for `"<New Business Name>" <Location> address phone hours facebook instagram reviews`:
- Collect verified branch addresses, exact road names, landline/mobile/WhatsApp numbers, Google Maps coordinates, core services/specialties/academy/sub-brands, and real social profiles.
- Evaluate if public high-res photos exist; if not (or if watermarked/low-res), generate cohesive bespoke editorial photography while informing the user where they can drop in real studio photos (`public/images/`).

### C. Elevated Niche-Matched Color Palette Design
Unless the user explicitly requests the exact reference colors, design a **timeless, elevated luxury palette** tailored to the target business's niche and photography warmth:
- *Example Luxury Salon / Bridal / Hospitality Palette:*
  - `--ink: #1b1512` (Obsidian Espresso)
  - `--aub: #3d241c` / `--aub-deep: #261510` (Deep Velvet Espresso / Dark Truffle — primary dark brand)
  - `--purple: #9e7342` / `--champ: #c59b5f` (Burnished Antique Champagne Gold — luminous accent)
  - `--plum: #1e1410` (Velvet Cacao — footer & marquee)
  - `--lav: #f5efe7` / `--warm: #fcf9f5` (Cashmere Sand & Silk Alabaster — alternating light washes)
  - `--orchid: #e3c79e` (Champagne Pearl — dark-surface highlight)
  - `--line: #e2d6c8` / `--muted: #6e625b` (Champagne Travertine & Warm Taupe)
- Harmonize **every** token consistently: scroll progress bar, hero scrims, floating orbital halo, closing CTA glow, custom SVG logo (`BrandLogo.tsx`), `src/app/icon.svg` favicon, `::selection`, and custom scrollbar!

---

## 3. Phase 2 — Scaffolding & Bespoke Desktop + Portrait-Mobile Imagery

### Project Setup
1. Initialize clean **Next.js (App Router) + TypeScript + Tailwind CSS + Lucide Icons** (`package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, clean `.gitignore`).
2. Create a custom branded SVG favicon at **`src/app/icon.svg`** (prevents `/favicon.ico` 404s).
3. Load Google Fonts via `<link>` in `src/app/layout.tsx` (e.g., high-contrast display serif like `Cormorant Garamond` + `Playfair Display` paired with `Manrope`), include `suppressHydrationWarning` on `<html>`, `<a href="#main-content" className="skip-link">Skip to content</a>`, `<main id="main-content">`, and complete **OpenGraph + Twitter Card + `metadataBase`** metadata (zero Next.js build warnings!).

### Bespoke Image Generation Strategy
- Generate in **batches of 2–3 parallel calls** (avoids transient 503 capacity bursts).
- **Desktop Wide (`16:9` / `4:3`) Images:** Compose hero banners with dark moody negative space on the left third for crisp white typography; give every category card its own distinct photograph (never duplicate photos across adjacent cards).
- **Bespoke Portrait Mobile (`3:4`) Images (Mandatory for Main Hero & Key Portrait Heroes/Arch Cards!):**
  - Compose with main subjects cleanly centered in the **upper 55%** with generous top headroom (for arch curves) and smooth dark atmospheric shadow across the **lower 45%** so mobile headlines + full-width CTAs NEVER overlap faces!
  - Save as `public/images/hero-home-mobile.jpg`, `public/images/service-<key>-mobile.jpg`, etc., and swap cleanly via responsive `mobileSrc` (`<img className="md:hidden">` + `<img className="hidden md:block">`).
- Explicitly enforce **zero text, zero logos, zero watermarks** in every image prompt.

---

## 4. Phase 3 — Data Architecture, Motion Engine & Complete Pages

### Structured TypeScript Data (`src/data/`)
- `brand.ts`: Verified business name, tagline, flagship address, real hotlines/WhatsApp numbers, WhatsApp deep-link builder, navigation items, marquee terms, and **100% synced company stats** (matching actual branch count & exact catalog item count everywhere!).
- `services.ts` (or primary offerings catalog): Full structured categories, subcategories, goal chips (making sure every goal chip actually matches real rows in that category!), `mobileImage` paths, published pricing, and homepage highlights.
- `locations.ts`: Real verified business locations with accurate coordinates (`lat`, `lng`), Haversine distance calculator, nearest-neighbor finder, Google Maps embed & directions URLs.
- `offers.ts` / `blog.ts` / `academy.ts` (if applicable): Campaigns, tiered spotlights, long-form editorial articles, or academy/course listings.

### Complete Motion Engine (`src/components/MotionPrimitives.tsx`)
1. `GlobalMotionEngine` — Global fine-pointer magnetic follow (`style.translate`) on every `.btn` & `.pill-btn`, resetting on pointer leave & scroll.
2. `ScrollProgressBar` — `requestAnimationFrame` glowing top progress bar.
3. `HeroScrollStage` — Drives `--hp` (`0.000 → 1.000`) for hero scroll-out fade & glide.
4. `ImmersiveVisionStage` — Drives `--ip` (`0.000 → 1.000`) across `210vh` pinned sticky stages (zoom-out + vignette + copy glide + letter-spacing compression).
5. `SplitHeading` — Masked line-by-line upward reveal (`0.11s` stagger).
6. `Reveal` — Staggered `translateY(32px) scale(0.985) → none` reveal.
7. `WipeReveal` — Rounded-inset `clip-path` image curtain reveal + `img scale: 1.08 → 1`.
8. `TiltCard` — Live 3D perspective pointer tilt on fine-pointer devices.
9. `ParallaxImage` — Desktop `translate3d` parallax + Ken Burns animation + optional `mobileSrc` portrait swap.
10. `CountUpNumber` — **SSR renders final target value** (SEO & pre-scroll integrity), then animates `0 → target` (`1600ms` cubic ease-out) on scroll intersection.

### Per-Route SEO & Static Generation
- Add unique `<title>` and `<meta name="description">` on **every single route** (including `"use client"` routes via sibling `layout.tsx` metadata exports).
- Implement `generateStaticParams()` and clean deduplicated titles on all dynamic routes (`/locations/[slug]`, `/blog/[slug]`, etc.).
- Create a bespoke editorial **`src/app/not-found.tsx`** 404 page matching the brand's wash, watermark, and typography.

---

## 5. Phase 4 — Mandatory CSS, Mobile (`375px`) & Luxury UI Micro-Craft Safeguards

Apply ALL 15 proven safeguards on the first pass so zero subtle UI bugs ever appear:

1. **Tailwind v4 `@layer base` Golden Rule (CRITICAL!):** Always wrap base element resets (`*`, `html`, `body`, `a`, `img`, `button/input`) inside `@layer base { ... }` in `globals.css`. Unlayered `img { display: block; }` overrides Tailwind v4 `@layer utilities` and silently breaks `.hidden md:block` / `.md:hidden` responsive image swaps!
2. **Never Override Tailwind Margin Utilities:** Never put unlayered `margin: 0` on `.display` or `.lead` classes that use `mt-*`.
3. **Zero Serif Descender Clipping (All Viewports):**
   ```css
   .split-mask { display: block; overflow: hidden; padding-bottom: 0.22em; margin-bottom: -0.22em; }
   ```
4. **Zero Right-Edge 4% Strip on Parallax Backgrounds:** Always apply `max-width: none !important;` on `.hero-bg` (`width: 108%; inset: -4%`).
5. **Instant Hover After Stagger Reveal:**
   ```css
   .reveal.visible:hover, .reveal.visible > *:hover { transition-delay: 0s !important; }
   ```
6. **Zero Double `×` Clear Icons on `<input type="search">`:** Hide `::-webkit-search-cancel-button`.
7. **Zero Neighbor Card Stretch on Expandable Maps/Accordions:** Always put `items-start` on multi-column grids containing inline accordions/maps.
8. **Zero Horizontal Scrollbar or Clipping on `375px` Card Pills:** Never use `overflow-x-auto` on card action pill rows — use `flex-wrap` with compact `< 420px` padding (`px-3 text-[9px]`), plus extra bottom/left inner padding (`px-5 pb-8 sm:px-8 sm:pb-10`) on bottom-rounded inverted-arch cards.
9. **Mobile Hero Portrait Clearance (`< 768px`):** Align hero copy to the lower dark scrim zone (`align-items: flex-end`, `padding-top: 230px` on main hero, `pt-60` on portrait inner heroes), use bottom-to-top dark scrims, hide `.scroll-cue` on `< 768px` so it never collides with buttons, and stack mobile CTA pairs cleanly (`w-full sm:w-auto`).
10. **Mobile Cinema Lightbox & Video Posters (`375px`):** Stack lightbox modals cleanly on `< sm` (top bar above, `4:3` image canvas middle, caption + controls dock BELOW) so controls never overlap text/faces; keep inline poster play pills compact on `< sm`.
11. **40px+ Mobile Touch Targets & Clean Micro-Actions:** Hide inline middot separators on mobile (`hidden sm:inline`), render `min-h-[40px]` tactile tap chips on branch cards/links, equalize 2-col mobile grid chip heights (`h-full`), shorten input placeholders so zero placeholders truncate at `375px`, and cap mobile embedded map heights (`h-[300px] sm:h-[420px]`).
12. **Tablet (`768×1024`) Editorial Balance:** Use `md:grid-cols-2 lg:grid-cols-12` / `md:grid-cols-2 lg:grid-cols-3` on category/bento grids so `768px` tablet renders balanced 2-column layouts instead of stretched single columns.
13. **Active Parent Nav & Keyboard A11y:** Highlight parent nav links (`SERVICES`) on child routes (`/hair`, `/skin`, etc.); close Mobile Drawer & Modals via `Escape`; reveal headroom sticky navbar on `focusin`; link **every** form `<label htmlFor>` to its input `id` + `autoComplete`.
14. **Luxury Micro-Craft & Clean Footer:** Add brand `::selection`, refined slim desktop scrollbar, crisp `:focus-visible` ring, subtle desktop **Scroll-to-Top (`↑`)** button above floating WhatsApp/chat pills (`scrollY > 700`), `lg:pr-40` footer clearance, clean arrow-free footer links (`Find a salon`, `Facebook`, `Instagram`, `TikTok`, `YouTube`), and full `prefers-reduced-motion: reduce` support.
15. **Clean Port Restarts:** Before running `npm run start -- -p 3000`, always kill any stale Node process listening on port `3000` so QA always tests the freshest production build.

---

## 5B. Proactive "Better-Than-Reference" Value-Add Upgrades

While preserving 100% of the reference site's architectural elegance and animation fluidity, proactively think like a **Principal Product Designer & Frontend Engineer** and add high-impact improvements whenever they genuinely elevate the target business:

1. **Business-Specific Offerings Discovered in Search:** If Google/web research reveals a major pillar of the target business that the reference site did NOT have (for example, a **Beauty Academy / Training Courses** `/academy`, **Online Menu / Packages**, **Awards & Reviews Showcase**, or **Multi-Studio Comparison**), proactively design and integrate it seamlessly using the exact same luxury design system (matching typography, arches, motion primitives, and booking/enquiry flow) — or highlight it cleanly in the navigation and homepage!
2. **Elevated Palette & Visual Cohesion:** If the reference site's colors feel dated or clash with the new business's niche, upgrade to a richer, timeless editorial palette that harmonizes with the bespoke photography, SVG logo, favicon, scrollbars, and dark scrims.
3. **Superior Mobile Experience:** Go beyond the reference site on mobile by generating bespoke `3:4` portrait mobile heroes, stacking video/film lightboxes cleanly on `< sm`, ensuring `40px+` tap targets everywhere, adding `Escape` keyboard close on drawers/modals, and ensuring `768px` tablet uses balanced 2-column grids.
4. **Conversion & Micro-Craft Polish:** Pre-fill WhatsApp messages with the exact selected service/branch/offer, render final counter numbers in SSR HTML before scroll count-up, add subtle Scroll-to-Top (`↑`), brand `::selection`, `:focus-visible` accessibility rings, custom `not-found.tsx`, and complete OpenGraph + Twitter social sharing previews.
5. **Restraint Guardrail:** Only add enhancements that genuinely help real customers or elevate visual polish. **Never** add gimmicky popups, cluttered badges, distracting stock widgets, or extra noise that dilutes the luxury editorial minimalism.

---

## 6. Phase 5 — Mandatory Iterative Reference Re-Study & 4-Viewport Live Chrome QA Loop

Never treat the first build as finished. Execute a **multi-pass iterative re-study loop** directly comparing the live Reference URL against `http://localhost:3000`:

1. **Zero-Warning Production Build & Clean Server:** Run `npm run build` (**0 TS errors, 0 ESLint errors, 0 metadata warnings**), kill any stale process on port `3000`, and start `npm run start -- -p 3000`.
2. **Iterative Pass 1 — Visual, Layout & Content Side-by-Side Re-Study (`Reference URL` vs `localhost:3000`):**
   - Re-open the live Reference URL side-by-side with `localhost:3000` in Chrome across Desktop (`1440×900`) and Mobile (`390×844`).
   - Hunt for ANY missed section, asymmetric grid proportion, missing sub-header/footnote, button wrapping, metadata fallback, count inconsistency, or image crop difference. Fix all P0/P1/P2 findings and rebuild.
3. **Iterative Pass 2 — Deep Code-Level Animation & Mouse-Hover Re-Study:**
   - Re-inspect the Reference URL's live `style.css` / `site.js` AND actively hover/scroll on `localhost:3000` to verify **every single motion detail** works identically: Ken Burns zoom, floating halo, `--hp` hero scroll-out, `--ip` pinned stage zoom + vignette + `letter-spacing` compression, `.wipe.in` curtains, magnetic `style.translate`, diagonal sheen `::after`, 3D tilt `style.transform`, parent-hover child-CTA inversion, hairline hover wash, glowing scroll progress bar, and animated modals.
   - If any animation feels weaker, slower, or delayed on hover (`transition-delay` bug!), re-study the exact reference CSS/JS formula, refine it, and rebuild.
4. **Iterative Pass 3 — Exhaustive 4-Viewport Mobile & Tablet Audit (`375×812`, `390×844`, `768×1024`, `1440×900`):**
   - Inspect **every single route** from top to bottom at `375×812` (compact phone catches wrapping/scrollbars that `390px` hides!), `390×844`, and `768×1024`.
   - Confirm bespoke portrait mobile heroes are actually visible (not covered by desktop images), zero face slicing, zero scrollbars/clipped pills, zero overlapping modal controls, zero dangling middots, zero truncated placeholders, zero horizontal overflow, zero broken images, zero 404s, zero application console errors, and unique `<title>` on every route.
5. **Final Re-Verification Gate:** After fixing the final pass's findings, rebuild and run one final live Chrome confirmation pass proving **100% PASS with zero regressions** before moving to GitHub & Vercel deployment!

---

## 7. Phase 6 — GitHub Repository Creation, Push & Live Vercel Deployment

1. **Clean Git Initialization & Commit:**
   - Ensure `.gitignore` excludes `node_modules/`, `.next/`, `.env*`, and build artifacts.
   - Run `git init -b main`, `git add -A`, and create a clean commit.
2. **Create GitHub Repository & Push:**
   - Create a new empty Public GitHub repository (`<business-slug>`) via `gh` CLI or Chrome (`https://github.com/new` if signed in; pause cleanly for user sign-in if needed — never bypass auth).
   - Add remote (`git remote add origin https://github.com/<user>/<repo>.git`) and `git push -u origin main`.
3. **Deploy to Vercel Production (`https://vercel.com/new`):**
   - Import the pushed GitHub repository on Vercel (Next.js auto-detected, zero manual build config needed).
   - If Vercel prompts for GitHub App repository permission or email 2FA identity verification, pause clearly and guide the user through the 1-click confirmation in Chrome, then resume in the same tab.
   - Monitor the build to completion, open the live `.vercel.app` production URL in Chrome, confirm **HTTP 200** + **0 console errors** + clean visual render, and deliver:
     - **Live Production URL (`https://<project>.vercel.app/`)**
     - **GitHub Repository URL**
     - **Transparent Real-vs-Placeholder Data Summary**

---

## 8. Quick Copy-Paste Prompt for Future Projects

Attach `WEBSITE_REBUILD_BLUEPRINT.md` in any new chat and send ONLY this:

```text
Attached WEBSITE_REBUILD_BLUEPRINT.md (v2.1) eke thiyena complete end-to-end playbook eka 100% follow karala aluth website ekak develop karala live deploy karala denna:

- Reference Website URL: <PASTE_REFERENCE_URL_HERE>
- New Business Name & Location: <YOUR_BUSINESS_NAME_AND_CITY>
- Extra Business Details / Preferences (Optional): <ANY_SPECIFIC_SERVICES_COURSES_OR_COLOR_PREFERENCE>

Instructions:
1. Reference site eke every page, exact CSS & JS animations, mouse hover effects, saha scroll choreography study karanna.
2. Aluth business eke real Google search details integrate karala, niche ekata galapena elevated luxury color theme ekak saha desktop + portrait-mobile (3:4) bespoke images generate karanna.
3. Build karata passe, reference site eka NAWATHA NAWATHA side-by-side re-study karala (layout, animations, hovers, saha 375px / 390px / 768px / 1440px mobile/tablet viewports) thiyena hama adupaduwakma iterative passes walin 100% fix karanna.
4. Reference site ekata wada aluth website eka thawath hoda karanna genuine value-add UX/feature improvements thiyenawanm (e.g., business-specific pages, micro-craft polish, accessibility, custom 404, OG previews) ewath clean widiyata add karanna.
5. Zero warnings & zero UI issues confirm karala, GitHub repo ekak create karala push karala, Vercel eke live deploy karala final live URL eka denna.
```
