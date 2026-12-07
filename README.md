# Salon Aura

A modern, luxury editorial website built for **Salon Aura**, Sri Lanka's premier unisex salon, bridal sanctuary, and beauty academy. Crafted with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4** in an **Obsidian Espresso, Burnished Champagne Gold & Warm Silk Alabaster** aesthetic.

**Live Production Site:** [https://salon-aura-phi.vercel.app](https://salon-aura-phi.vercel.app/)

---

## About Salon Aura

**Salon Aura** delivers calm luxury hair, skin, nail, body, men's grooming, and couture bridal artistry across Wayamba region — backed by published pricing, senior stylists, and hands-on academy training.

- **Salon AURA & Academy (Flagship — Negombo Road)**
  - **Address:** No. 89A, Negombo Road, Kurunegala, Sri Lanka
  - **Hotline:** `037 222 1743`
  - **Mobile & WhatsApp:** `077 555 4422`
- **Salon AURA + (Puttalam Road Studio)**
  - **Address:** No. 507, Puttalam Road, Kurunegala, Sri Lanka
  - **Direct Contact:** `071 081 5414`

---

## Screenshots

### Desktop — Editorial Hero
![Salon Aura Kurunegala Desktop Hero](docs/screenshots/desktop-hero.png)

### Desktop — Beauty Mood Bento Showcase
![Salon Aura Kurunegala Beauty Mood Grid](docs/screenshots/desktop-services.png)

### Mobile — Portrait Hero & App Bar (`390×844`)
<p align="center">
  <img src="docs/screenshots/mobile-hero.png" alt="Salon Aura Kurunegala Mobile View" width="340" />
</p>

---

## Key Highlights

- **Complete Multi-Page Experience:** Home, Services Overview + 214-item searchable Price Directory, dedicated category pages (`/hair`, `/skin`, `/nails`, `/body`, `/waxing`, `/mens-grooming`, `/kids`), `/bridal`, `/academy` (**Salon AURA Beauty Academy** courses & WhatsApp enrolment), `/offers`, `/locations` + individual Kurunegala studio pages, `/franchise`, `/our-story`, `/blog` (*The Glow Edit*) + article pages, Legal pages, and a custom editorial `404` page.
- **Luxury Motion & Micro-Interactions:** Ken Burns hero zoom, floating champagne-gold halo, scroll-linked hero fade (`--hp`), pinned `210vh` Vision Stage (`--ip` zoom + vignette + letter-spacing compression + count-up stats), rounded-inset image curtain wipes, 3D tilt cards, diagonal glass-sheen magnetic buttons, headroom sticky navbar, and animated booking/film modals.
- **Interactive Concierge Flows:** Pre-selected WhatsApp Booking Modal, browser geolocation **"Nearest to Me"** distance sorting, inline expanding Google Maps accordions, interactive goal chips, and pre-filled franchise enquiry routes.
- **Mobile-First Art Direction:** Bespoke `3:4` portrait mobile photography, responsive `375px` / `390px` / `768px` / `1440px` layouts, full-screen slide-in mobile drawer, and sticky 5-slot mobile quick-links bar.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, Static & SSG)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 + Custom CSS Design Tokens
- **Icons:** Lucide React
- **Fonts:** Cormorant Garamond, Playfair Display & Manrope
- **Hosting:** Vercel Production

---

## Running Locally

### Prerequisites
- **Node.js 18.18+** (or Node.js 20 / 22 LTS)
- **npm** (included with Node.js)

### 1. Clone the repository
```bash
git clone https://github.com/DilshanIndunil/salon-aura.git
cd salon-aura
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production build & preview
```bash
npm run build
npm run start
```

---

## Deployment

This repository is connected to **Vercel**. Every push to the `main` branch automatically builds and deploys to [https://salon-aura-phi.vercel.app](https://salon-aura-phi.vercel.app/).
