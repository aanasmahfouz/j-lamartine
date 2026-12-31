<div align="center">

# J.LAMARTINE

### Egypt's Premier Mega Fashion Store — Women, Men & Kids · Est. 2014

**A quiet-luxury, bilingual (`EN` LTR / `AR` RTL) Next.js e-commerce flagship crafted with full-viewport vertical curtain-parallax motion, asymmetric editorial collections, and 4-branch Egypt boutique integration.**

<p>
  <img src="https://img.shields.io/badge/Next.js-15-262626?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-262626?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-262626?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-262626?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-262626?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Swiper-Creative_3D-262626?style=for-the-badge&logo=swiper&logoColor=white" alt="Swiper" />
  <img src="https://img.shields.io/badge/i18n-EN_%7C_AR_(RTL)-8d8277?style=for-the-badge" alt="Bilingual EN and AR" />
</p>

<p>
  <a href="https://j-lamartine.vercel.app/en">
    <img src="https://img.shields.io/badge/Live_Demo_(EN)-j--lamartine.vercel.app-262626?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo English" />
  </a>
  <a href="https://j-lamartine.vercel.app/ar">
    <img src="https://img.shields.io/badge/Live_Demo_(AR_%D8%B9%D8%B1%D8%A8%D9%8A)-j--lamartine.vercel.app%2Far-8d8277?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo Arabic" />
  </a>
</p>

**Live Storefront:** [https://j-lamartine.vercel.app](https://j-lamartine.vercel.app) · [English (`/en`)](https://j-lamartine.vercel.app/en) · [العربية (`/ar`)](https://j-lamartine.vercel.app/ar)

<br />

<img src="./docs/screenshots/hero-en.png" alt="J.Lamartine — Winter Edit English Flagship Hero" width="100%" />

</div>

---

## Visual Showcase

### Bilingual Luxury Experience (`English LTR` & `العربية RTL`)

Full logical layout mirroring (`dir="ltr"` ↔ `dir="rtl"`), localized EGP currency formatting (`EGP 9,850.00` / `٩٬٨٥٠ ج.م`), and paired luxury typography (`Jost` + `Cormorant Garamond` for English · `Tajawal` + `Amiri` for Arabic).

<table>
  <tr>
    <td width="50%">
      <img src="./docs/screenshots/hero-ar.png" alt="J.Lamartine Arabic RTL Hero" width="100%" />
      <p align="center"><sub><b>Arabic RTL Flagship Hero</b> — Mirrored icons, Tajawal typography & left-edge pagination dots</sub></p>
    </td>
    <td width="50%">
      <img src="./docs/screenshots/split-editorial.png" alt="Split 50/50 Editorial Slide & Compact 47px Header" width="100%" />
      <p align="center"><sub><b>50/50 Editorial Split</b> — Compact 47px solid white sticky header & full-bleed Men's / Women's panels</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./docs/screenshots/explore-search.png" alt="Explore The Collection Full-Bleed Search" width="100%" />
      <p align="center"><sub><b>Explore The Collection</b> — Full-bleed dark editorial search gateway with live catalog lookup</sub></p>
    </td>
    <td width="50%">
      <img src="./docs/screenshots/collection-plp.png" alt="Asymmetric Editorial Collection PLP" width="100%" />
      <p align="center"><sub><b>Asymmetric Collection Grid (PLP)</b> — 2×2 studio cards paired with monumental editorial portrait & live Filters drawer</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./docs/screenshots/product-pdp.png" alt="45/55 Product Detail Page" width="100%" />
      <p align="center"><sub><b>45/55 Editorial PDP</b> — Vertical gallery pagination dots, ringed color swatches, size selector & boutique accordions</sub></p>
    </td>
    <td width="50%">
      <img src="./docs/screenshots/boutiques-ar.png" alt="J.Lamartine Egypt 4 Flagship Boutiques in Arabic" width="100%" />
      <p align="center"><sub><b>4 Egypt Flagship Boutiques (AR)</b> — Genena Mall Nasr City, Genena City Sharm El-Sheikh, 6th of October & Mariouteya</sub></p>
    </td>
  </tr>
</table>

<details>
<summary><b>View Mobile Arabic RTL Preview (390×844)</b></summary>
<br />
<p align="center">
  <img src="./docs/screenshots/mobile-ar.png" alt="J.Lamartine Mobile Arabic RTL" width="320" />
</p>
</details>

---

## Key Features & Motion Engineering

- **Full-Viewport Vertical Curtain-Parallax Homepage**
  - Powered by `Swiper` (`EffectCreative`, `Mousewheel`, `Pagination`, `Keyboard`) with `600ms` transitions, receding `-24%` previous-slide depth (`opacity: 0.92`), and seamless wheel release into the crisp white footer.
- **Adaptive Dual-State Fixed Header (`228px` → `47px`)**
  - Starts transparent over a seamless dark gradient with the `34px` `#f2f2f2` accessibility bar, centered J.Lamartine crest & serif wordmark, 8-category navigation bar, and auto-rotating announcement ticker.
  - Collapses smoothly into a single-row `47px` solid white sticky bar on Slides 1–3 and scrolled inner pages.
- **Interactive Luxury Overlays**
  - **Full-Width Mega Menu**: 4 structured navigation columns on `#FFFFFF` + 3 editorial visual highlights on `#FAFAFA` + bottom `DISCOVER THE LINE` bar.
  - **Instant Bilingual Search Overlay**: Real-time filtering across Women, Men, Kids, Footwear, and Accessories in both English and Arabic, paired with a `4×2` studio suggestion grid.
  - **Persistent Shopping Bag & Wishlist**: Slide-over Cart Drawer with size/color metadata, quantity steppers, EGP subtotals, simulated boutique checkout, and 1-click **WhatsApp Boutique Order** pre-fill.
  - **Language & Region Switcher**: Exclusively supports **English (`en`, LTR)** and **العربية (`ar`, RTL)**, preserving the active route via Next.js middleware and cookies.
- **Complete Multi-Page Storefront (Zero Dead Links)**
  - `/[locale]` — Full-Screen Vertical Swiper Homepage + Footer
  - `/[locale]/collections/[category]` — Women, Men, Kids, Footwear, Bags & Accessories, Winter Edit & New Arrivals PLPs
  - `/[locale]/product/[slug]` — 45/55 Editorial Product Detail Pages
  - `/[locale]/boutiques` — 4 Flagship Egypt Boutiques with Google Maps & WhatsApp Desks
  - `/[locale]/our-world` — Brand Heritage Since 2014
  - `/[locale]/wishlist`, `/[locale]/contact`, `/[locale]/faq`, `/[locale]/size-guide`

---

## Design Token System

| Token | Value | Application |
| :--- | :--- | :--- |
| `--jl-black` | `#262626` | Primary ink, rectangular CTAs, active borders, hairline icons |
| `--jl-white` | `#FFFFFF` | Base canvas, compact header, mega menu, search panel, footer |
| `--jl-grey-100` | `#FAFAFA` | PLP sub-category ribbon, mega menu editorial tint |
| `--jl-grey-200` | `#F2F2F2` | `34px` accessibility bar, studio product image backdrop |
| `--jl-grey-300` | `#E5E5E5` | Architectural hairlines & dividers |
| `--jl-grey-600` | `#6F6F6F` | Breadcrumbs, secondary copy & placeholders |
| `--jl-brown-300` | `#8D8277` | Warm cashmere-inspired editorial accents |

---

## About J.Lamartine (Egypt · Est. 2014)

**J.Lamartine** is an Egyptian Mega Fashion Store uniting curated Women's, Men's, and Kids' collections under one roof across four branches:

| # | Branch | City | Direct Contact |
| :---: | :--- | :--- | :--- |
| **01** | **Genena Mall** — 9 Dr. Batrawy St., off Abbas El Akkad, Nasr City | Cairo | `+20 12 1210 2802` |
| **02** | **Genena City** — 38 Haloumy St., Ground Floor, Naama Bay | Sharm El-Sheikh | `+20 12 1210 3663` |
| **03** | **6th of October City** — Central Axis Commercial Promenade | Giza | `+20 12 1210 2802` |
| **04** | **Mariouteya** — Mariouteya Main Boulevard, Pyramids District | Giza | `+20 12 1210 2802` |

- **Official Channels**: [Linktree](https://linktr.ee/j.lamartine) · [Instagram](https://www.instagram.com/j.lamartine.eg) · [Facebook](https://www.facebook.com/jlamartine) · [TikTok](https://www.tiktok.com/@j.lamartine.store)

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, SSR/SSG, `[locale]` routing & Middleware)
- **UI & Styling**: React 19, TypeScript 5, Tailwind CSS v4 (logical RTL/LTR properties)
- **Motion**: Swiper 11 (`EffectCreative` vertical parallax) & Framer Motion 12
- **Icons**: Lucide React (`1.3px` luxury hairline strokes) + Custom J.Lamartine Heraldic Crest SVG
- **Typography**: `Jost`, `Cormorant Garamond`, `Tajawal`, `Amiri`

---

## Getting Started Locally

```bash
# 1. Clone the repository
git clone https://github.com/aanasmahfouz/j-lamartine.git
cd j-lamartine

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **`http://localhost:3000/en`** for English (LTR) or **`http://localhost:3000/ar`** for Arabic (RTL).

---

<div align="center">
  <sub>Crafted with precision for <b>J.Lamartine Egypt</b> · Quiet Luxury Architecture</sub>
</div>
