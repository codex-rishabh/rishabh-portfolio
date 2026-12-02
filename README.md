# Rishabh Kumar — Personal Website & Developer Portfolio

A lightweight, responsive, **Dark + Blue Professional** personal website and developer portfolio built with semantic HTML5, CSS3, and Vanilla JavaScript.

Live Website: https://codex-rishabh.vercel.app

---

## Project Structure

- `index.html` — Semantic HTML5 markup for Hero (with Phylo interactive companion), About & Academics, Featured Projects, Categorized Skills, Live GitHub Activity, and Contact sections, plus SEO/OpenGraph/`Person` JSON-LD metadata.
- `css/styles.css` — Deep navy-charcoal (`#060913`) and slate-surface (`#0b1120`) theme with electric blue (`#3b82f6` / `#38bdf8`) and lavender-purple (`#a78bfa`) accents, selective Nothing-inspired `Doto` dot-matrix display typography, `Space Grotesk` / `Plus Jakarta Sans` geometric sans-serif fonts, Flexbox & Grid layouts, and mobile-optimized breakpoints.
- `js/main.js` — Typing effect, scroll-spy navigation, accessible `inert` mobile drawer & modal helpers, scroll reveal, hardware-adaptive depth parallax, continuous neon cursor ribbon with subtle micro-particles and click ripple, Phylo interactive SVG companion (`initPhyloCharacter()`), GitHub REST API showcase (`codex-rishabh`), resume summary modal/download, and EmailJS contact form validation.
- `assets/favicon.svg` — Dark + Blue monogram SVG icon (`RK`).
- `assets/images/portfolio-og-preview.jpg` — Open Graph & Twitter card preview image (`1200x630`).
- `robots.txt`, `sitemap.xml`, `site.webmanifest` — Crawler directives, XML sitemap, and standalone PWA manifest.

## Featured Projects

1. **NEXORA AI — Multimodal AI Companion** (`https://nexora-ai-omega-seven.vercel.app`)
2. **AI Flashcard Generator** (`https://github.com/codex-rishabh/flashcard-generator`)

## Contact & Profile Details

- **Name:** Rishabh Kumar
- **Role:** B.Tech CSE Student & Aspiring Software Developer
- **GitHub:** [@codex-rishabh](https://github.com/codex-rishabh)
- **LinkedIn:** [rishabhkumar-cse](https://www.linkedin.com/in/rishabhkumar-cse)
- **Email:** krishabh7928@gmail.com

## Remaining Launch Items

1. **Schedule a Meeting (`index.html`, `#schedule-meeting-btn`):** Replace `href="#schedule-meeting"` with your scheduling page URL (e.g., Calendly or Cal.com).
2. **Resume PDF:** Upload a verified PDF resume and link it inside `initResumeModal()` if preferred over the built-in HTML template summary.
3. **Custom Domain (`www.rishabhkumar.com`):** After connecting the domain in Vercel DNS, update the canonical, OpenGraph, JSON-LD, `robots.txt`, and `sitemap.xml` URLs from `https://codex-rishabh.vercel.app/` to `https://www.rishabhkumar.com/`.

## Deployment on Vercel

This static site is hosted on Vercel from the GitHub repository (`codex-rishabh/rishabh-portfolio`). Push verified changes to `main` to trigger production deployment.
