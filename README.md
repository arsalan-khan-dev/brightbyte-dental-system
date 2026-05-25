<div align="center">

<br/>

```
██████╗ ██████╗ ██╗ ██████╗ ██╗  ██╗████████╗██████╗ ██╗   ██╗████████╗███████╗
██╔══██╗██╔══██╗██║██╔════╝ ██║  ██║╚══██╔══╝██╔══██╗╚██╗ ██╔╝╚══██╔══╝██╔════╝
██████╔╝██████╔╝██║██║  ███╗███████║   ██║   ██████╔╝ ╚████╔╝    ██║   █████╗  
██╔══██╗██╔══██╗██║██║   ██║██╔══██║   ██║   ██╔══██╗  ╚██╔╝     ██║   ██╔══╝  
██████╔╝██║  ██║██║╚██████╔╝██║  ██║   ██║   ██████╔╝   ██║      ██║   ███████╗
╚═════╝ ╚═╝  ╚═╝╚═╝ ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═════╝    ╚═╝      ╚═╝   ╚══════╝
                          D E N T A L   S T U D I O
```

<br/>

[![Live Demo](https://img.shields.io/badge/LIVE%20DEMO-View%20Website-0d1117?style=for-the-badge&logo=vercel&logoColor=white&labelColor=2d6a4f)](https://arsalan-khan-dev.github.io/brightbyte-dental-system)
[![GitHub Repo](https://img.shields.io/badge/GitHub-brightbyte--dental--system-0d1117?style=for-the-badge&logo=github&logoColor=white&labelColor=161b22)](https://github.com/arsalan-khan-dev/brightbyte-dental-system)
[![License](https://img.shields.io/badge/LICENSE-MIT-0d1117?style=for-the-badge&logoColor=white&labelColor=2d6a4f)](./LICENSE)

<br/>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Font Awesome](https://img.shields.io/badge/Font%20Awesome-528DD7?style=flat-square&logo=fontawesome&logoColor=white)
![Google Fonts](https://img.shields.io/badge/Google%20Fonts-4285F4?style=flat-square&logo=google&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-100%25-2d6a4f?style=flat-square)
![No Frameworks](https://img.shields.io/badge/Framework-Zero%20Dependencies-black?style=flat-square)

<br/>

> **A luxury dental studio website built with pure HTML, CSS, and JavaScript.**  
> Zero frameworks. Zero dependencies. Pure craftsmanship.

<br/>

---

</div>

<br/>

## Table of Contents

- [Overview](#overview)
- [Live Preview](#live-preview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Sections Breakdown](#sections-breakdown)
- [Tech Stack](#tech-stack)
- [JavaScript Modules](#javascript-modules)
- [CSS Architecture](#css-architecture)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Author](#author)

<br/>

---

## Overview

**BrightByte Dental Studio** is a fully hand-crafted, production-grade dental clinic website built with **pure HTML5, CSS3, and Vanilla JavaScript** — no libraries, no frameworks, no build tools required. Every interaction, every animation, and every layout decision has been written from scratch.

The site presents a premium dental practice based in Lahore, Pakistan, blending **clinical authority** with a **luxury hospitality aesthetic**. The design language draws from high-end editorial design — refined typography, controlled negative space, and purposeful motion.

<br/>

---

## Live Preview

<div align="center">

| Platform | Link |
|---|---|
| GitHub Pages | [arsalan-khan-dev.github.io/brightbyte-dental-system](https://arsalan-khan-dev.github.io/brightbyte-dental-system) |
| Repository | [github.com/arsalan-khan-dev/brightbyte-dental-system](https://github.com/arsalan-khan-dev/brightbyte-dental-system) |

</div>

<br/>

---

## Features

<br/>

**Animated Page Loader**
Custom branded loader with a progress bar and studio wordmark that holds the viewport until all assets are ready, then fades cleanly into the hero.

**Scroll-Aware Navbar**
The navigation auto-hides on scroll down and reappears on scroll up. It gains a frosted-glass background after 60px of scroll. Active section link is highlighted in real-time using `IntersectionObserver`.

**Scroll Reveal System**
Every major element uses a `.reveal` class observed by `IntersectionObserver`. Elements animate up and fade in with staggered `transition-delay` for sibling groups — no third-party library required.

**Animated Counters**
Statistics counters (8,400+ patients, 12+ years, 98% satisfaction) count up from zero using a cubic ease-out function driven by `requestAnimationFrame`. They trigger once when the stat enters the viewport.

**Before / After Comparison Sliders**
Three draggable before/after sliders for patient transformations. Supports mouse drag, touch swipe, and full keyboard navigation (`ArrowLeft` / `ArrowRight`). Built entirely in vanilla JS with pointer event listeners.

**Testimonials Carousel**
Auto-advancing testimonial slider with responsive visible-card count (1 on mobile, 2 on tablet, 3 on desktop). Includes dot navigation, prev/next buttons, touch swipe, and automatic layout recalculation on resize.

**Parallax Hero Image**
The hero background image responds to scroll with a subtle `translateY` parallax. Disabled automatically when the user has `prefers-reduced-motion` set.

**3D Card Tilt Effect**
Service cards, team cards, and before/after cards respond to mouse position with a live `rotateX` / `rotateY` tilt using `mousemove` events. Only activates on pointer devices.

**Skeleton Loading Screens**
All `img` elements inside `.skeleton` wrappers show an animated shimmer placeholder until the image fully loads. The shimmer is removed on both `load` and `error` events.

**Responsive Mobile Menu**
Full-screen mobile overlay menu triggered by a hamburger button. Closes on link click, close button press, or navigation. Traps scroll while open.

**Smooth Scroll with Navbar Offset**
All anchor links calculate the navbar height dynamically and offset the scroll target, so headings never hide behind the fixed navigation bar.

<br/>

---

## Project Structure

```
brightbyte-dental-system/
│
├── index.html              # Single-page application entry point (680 lines)
│
├── css/
│   └── style.css           # All styles — layout, components, animations (1,592 lines)
│
├── js/
│   └── main.js             # All interactivity — 13 independent modules (447 lines)
│
├── img/
│   ├── pic1.jpg            # Hero background / studio exterior
│   ├── pic2.jpg            # About section — studio interior (large)
│   ├── pic3.jpg            # About section — treatment room (small)
│   ├── pic4.jpg            # Services — cosmetic dentistry featured card
│   ├── pic5.jpg            # Services — orthodontics wide card
│   ├── pic6.jpg            # Team — Dr. Aisha Raza
│   ├── pic7.jpg            # Team — Dr. Zain ul Abideen
│   ├── pic8.jpg            # Team — Dr. Maryam Khalid
│   ├── pic9.jpg            # Before/After Case 1 — before
│   ├── pic10.jpg           # Before/After Case 1 — after (Smile Design + Veneers)
│   ├── pic11.jpg           # Before/After Case 2 — before
│   ├── pic12.jpg           # Before/After Case 2 — after (Clear Aligners)
│   ├── pic13.jpg           # Before/After Case 3 — before
│   ├── pic14.jpg           # Before/After Case 3 — after (Full Arch Implants)
│   ├── pic15.jpg           # Testimonial — Sana Mirza
│   ├── pic16.jpg           # Testimonial — Bilal Anwar
│   ├── pic17.jpg           # Testimonial — Hira Tariq
│   └── pic18.jpg           # Testimonial — Nadia Khan
│
└── README.md
```

<br/>

---

## Sections Breakdown

| Section | Description |
|---|---|
| **Loader** | Branded intro screen with animated progress bar — fades out after 2 seconds |
| **Navbar** | Fixed top navigation with scroll-hide, active link tracking, mobile hamburger |
| **Hero** | Full-viewport hero with parallax image, headline, animated stats counter, and CTA buttons |
| **About / Philosophy** | Two-column layout — stacked image cards with badge, three-pillar philosophy grid |
| **Services** | Asymmetric bento-style card grid — 6 services across featured, tall, standard, and wide card variants |
| **Team** | Three specialist cards with image, credentials, qualifications, and accent variant |
| **Experience** | Dark full-width section with 4 animated counter stats and left-side editorial copy |
| **Before & After** | Three side-by-side draggable comparison sliders with treatment labels |
| **Testimonials** | Carousel with 4 patient reviews, avatar images, star ratings, and auto-advance |
| **Gallery** | Mosaic image grid — 5 images in tall, standard, and wide layout variants with hover overlays |
| **Technology** | Horizontal strip showcasing 4 clinical technologies: CBCT, 3D Printing, Laser, Digital Impressions |
| **Contact** | Two-column — contact details, social links, studio image with map pin overlay, call-to-book CTA |
| **Footer** | Four-column footer — brand, navigation, services, contact details with copyright line |

<br/>

---

## Tech Stack

<br/>

| Layer | Technology | Purpose |
|---|---|---|
| Structure | HTML5 | Semantic markup, ARIA attributes, accessible roles |
| Styling | CSS3 | Custom properties, Grid, Flexbox, animations, transitions |
| Behaviour | Vanilla JavaScript (ES6+) | All interactivity, no library dependencies |
| Icons | Font Awesome 6.5 | UI icons via CDN |
| Typography | Google Fonts | Cormorant Garamond (display) + DM Sans (body) |
| Performance | Native IntersectionObserver | Scroll reveal and counter triggers |
| Animation | CSS keyframes + requestAnimationFrame | Smooth, jank-free motion |

<br/>

**Dependencies: Zero.** No npm, no bundler, no framework. Open `index.html` directly in any browser.

<br/>

---

## JavaScript Modules

`main.js` is organized into 13 clearly commented, self-contained modules inside a single IIFE:

```
Module  1 — Loader              Page intro screen, overflow lock/unlock
Module  2 — Navbar              Scroll-hide, scroll-show, background transition
Module  3 — Active Link         Real-time section tracking via scroll midpoint
Module  4 — Scroll Reveal       IntersectionObserver, staggered sibling animation
Module  5 — Hero Reveal         Sequenced hero element entrance on loader dismiss
Module  6 — Counter Animation   requestAnimationFrame cubic ease-out counter
Module  7 — Testimonials Slider Responsive carousel, touch, dots, auto-advance
Module  8 — Skeleton Loading    Shimmer removal on image load/error
Module  9 — Hero Parallax       scroll-based translateY, respects reduced-motion
Module 10 — Smooth Scroll       Anchor click handler with navbar offset compensation
Module 11 — Card Tilt Effect    mousemove 3D rotateX/rotateY, hover-only devices
Module 12 — Active Nav Style    Dynamic <style> injection for .active link state
Module 13 — Before/After Slider Mouse, touch, keyboard drag comparison sliders
```

<br/>

---

## CSS Architecture

`style.css` is structured around **CSS Custom Properties** for a single source of truth on color, spacing, and typography:

```css
:root {
  --ivory:   #f9f6f1;   /* Background warm white    */
  --charcoal:#1a1a1a;   /* Primary text             */
  --burg:    #7c3033;   /* Brand accent — burgundy  */
  --burg-lt: #9e4a4d;   /* Hover state              */
  --gold:    #c9a84c;   /* Secondary accent — gold  */
  --muted:   #6b6560;   /* Secondary text           */
  --border:  #e8e2d9;   /* Subtle dividers          */
  --dark:    #111111;   /* Dark section backgrounds */
  --white:   #ffffff;
}
```

Layout is achieved entirely through **CSS Grid** and **Flexbox** with no utility-class framework. Responsive breakpoints are handled via standard `@media` queries at 480px, 700px, 900px, and 1200px.

<br/>

---

## Getting Started

**No installation required.**

```bash
# 1. Clone the repository
git clone https://github.com/arsalan-khan-dev/brightbyte-dental-system.git

# 2. Navigate into the project
cd brightbyte-dental-system

# 3. Open in browser — that is it
open index.html
```

Or drag `index.html` directly into any modern browser. Everything is self-contained.

<br/>

**For live-reload development:**

```bash
# Using VS Code Live Server extension — right-click index.html > Open with Live Server

# Using Python's built-in server
python -m http.server 3000
# Then visit: http://localhost:3000
```

<br/>

---

## Deployment

**GitHub Pages (Recommended)**

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/arsalan-khan-dev/brightbyte-dental-system.git
git push -u origin main
```

Then go to: **Repository Settings > Pages > Source: main branch / root**

Your site will be live at:
`https://arsalan-khan-dev.github.io/brightbyte-dental-system`

<br/>

**Alternative Platforms**

| Platform | Method |
|---|---|
| Netlify | Drag and drop the project folder at netlify.com/drop |
| Vercel | `vercel --prod` from the project root |
| Cloudflare Pages | Connect repository via dashboard |

<br/>

---

## Screenshots

<br/>

| Section | Preview |
|---|---|
| Hero | Full-viewport parallax hero with animated stats and CTA |
| Services | Bento-grid service layout with featured cosmetic dentistry card |
| Before / After | Interactive drag comparison sliders for 3 patient cases |
| Team | Doctor cards with credentials and accent variant |
| Testimonials | Auto-advancing carousel with avatar images and star ratings |

<br/>

---

## Author

<div align="center">

<br/>

**Arsalan Khan**

[![GitHub](https://img.shields.io/badge/GitHub-arsalan--khan--dev-161b22?style=for-the-badge&logo=github&logoColor=white)](https://github.com/arsalan-khan-dev)

<br/>

*Built with precision. Designed with purpose.*

<br/>

---

<sub>© 2026 BrightByte Dental Studio · Lahore, Pakistan · Built by Arsalan Khan</sub>

</div>
