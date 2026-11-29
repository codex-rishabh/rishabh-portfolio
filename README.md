# Rishabh Kumar — Developer Portfolio

A lightweight, responsive, dark-themed personal developer portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, ready to deploy on **GitHub Pages**.

## Project Structure

- `index.html` — Semantic HTML5 markup for Hero, About, Skills, Projects, GitHub, Education, and Contact sections.
- `css/styles.css` — Pure black (`#000000`) Nothing Phone-inspired editorial theme with white, grey, and hot-pink (`#ff2e93`) accents, `Doto` dot-matrix display typography, monospace technical labels, hairline grid lines, and responsive breakpoints.
- `js/main.js` — Typing effect, scroll-spy navigation, mobile drawer, scroll reveal, subtle pink cursor trail & click ripple, GitHub REST API showcase (`codex-rishabh`), resume template preview/download, and contact form validation.
- `assets/favicon.svg` — Custom SVG brand icon.
- `assets/images/` — Project preview images.

## Contact & Profile Details

- **Name**: Rishabh Kumar
- **GitHub**: `codex-rishabh` (`https://github.com/codex-rishabh`)
- **LinkedIn**: `https://www.linkedin.com/in/rishabhkumar-cse`
- **Email**: `krishabh7928@gmail.com`

## Remaining Customization Notes

1. **Project URLs (`index.html`, `#projects`)**: Replace the placeholder `Live Demo` and `GitHub Repository` buttons for *Myntra Fashion — E-Commerce Web Application* and *College AI Assistant* with your actual `<a href="...">` URLs once ready.
2. **Contact & Send Email Forms (`index.html`, `js/main.js`, `#contact-form`, `#send-email-form`)**: Connected to **EmailJS** browser SDK (`@emailjs/browser@4`) using Service ID `service_jr8ara4`, Template ID `template_q9xem9t`, and your public key (`Dqtj5NALfY3kEJA6W`). Ensure your EmailJS template (`template_q9xem9t`) sets **To Email** to `{{to_email}}` and includes `{{from_name}}`, `{{from_email}}`, `{{subject}}`, and `{{message}}` (and add your GitHub Pages domain in EmailJS security settings if origin restrictions are enabled).
3. **Resume (`js/main.js`)**: Update the resume modal or link directly to an uploaded PDF file when available.

## Deploying to GitHub Pages

1. Push this repository to GitHub (`https://github.com/codex-rishabh`).
2. Open **Settings → Pages** in the repository.
3. Select the `main` branch and `/ (root)` folder, then save.
