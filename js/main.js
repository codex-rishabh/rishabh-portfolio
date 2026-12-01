"use strict";

/**
 * Rishabh Kumar — Portfolio Interactions & Dynamic Features
 */
document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initTypingEffect();
  initNavigation();
  initScrollReveal();
  initPremiumDepthAndMotion();
  initProjectPlaceholders();
  initScheduleMeeting();
  initResumeModal();
  initGitHubShowcase("codex-rishabh");
  initContactForm();
  initSendEmailForm();
  initPinkCursorTrail();
  initPsychoCharacter();
});

/* --------------------------------------------------------------------------
   1. Footer Year
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   2. Typing Animation
   -------------------------------------------------------------------------- */
function initTypingEffect() {
  const typingEl = document.getElementById("typing-text");
  if (!typingEl) return;

  const phrases = [
    "Frontend Developer",
    "Interface Designer",
    "Tech Enthusiast",
    "B.Tech CSE Student"
  ];

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typingEl.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  function tick() {
    const current = phrases[phraseIndex];
    let delay = 90;

    if (isDeleting) {
      charIndex -= 1;
      typingEl.textContent = current.slice(0, charIndex);
      delay = 42;

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 340;
      }
    } else {
      charIndex += 1;
      typingEl.textContent = current.slice(0, charIndex);
      delay = 82;

      if (charIndex === current.length) {
        isDeleting = true;
        delay = 1750;
      }
    }

    window.setTimeout(tick, delay);
  }

  window.setTimeout(tick, 1800);
}

/* --------------------------------------------------------------------------
   3. Sticky Header, Scroll-Spy & Accessible Mobile Drawer
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const drawerClose = document.getElementById("drawer-close");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("mobile-backdrop");
  const desktopLinks = Array.from(document.querySelectorAll(".nav-link"));
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));
  const allSectionLinks = [...desktopLinks, ...mobileLinks];
  const sections = Array.from(document.querySelectorAll("main > section[id]"));
  let lastFocusedTrigger = null;

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  }

  function setActiveLink(sectionId) {
    allSectionLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === sectionId);
    });
  }

  function openDrawer() {
    if (!drawer || !backdrop || !menuToggle) return;
    lastFocusedTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : menuToggle;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    backdrop.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    drawerClose?.focus();
  }

  function closeDrawer({ restoreFocus = true } = {}) {
    if (!drawer || !backdrop || !menuToggle) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (restoreFocus && lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = drawer?.classList.contains("is-open");
    if (isOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  drawerClose?.addEventListener("click", () => closeDrawer());
  backdrop?.addEventListener("click", () => closeDrawer());

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => closeDrawer({ restoreFocus: false }));
  });

  document.addEventListener("keydown", (event) => {
    if (!drawer?.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      closeDrawer();
      return;
    }
    if (event.key === "Tab") {
      trapFocus(drawer, event);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && drawer?.classList.contains("is-open")) {
      closeDrawer({ restoreFocus: false });
    }
  });

  if ("IntersectionObserver" in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0.01
      }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();
}

/* --------------------------------------------------------------------------
   4. Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = Array.from(document.querySelectorAll("[data-reveal]"));
  if (items.length === 0) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.getAttribute("data-reveal-delay") || 0);
        window.setTimeout(() => {
          entry.target.classList.add("is-visible");
        }, delay);
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -36px 0px"
    }
  );

  items.forEach((item) => observer.observe(item));
}

/* --------------------------------------------------------------------------
   4B. Subtle Scroll Parallax, Section Transitions & Depth Effects
   -------------------------------------------------------------------------- */
function initPremiumDepthAndMotion() {
  const header = document.getElementById("site-header");
  const gridBg = document.querySelector(".editorial-grid-bg");
  const heroContent = document.querySelector(".hero-content");
  const heroAside = document.querySelector(".hero-aside");
  const sections = Array.from(document.querySelectorAll("main > section"));
  const previewImgs = Array.from(document.querySelectorAll(".project-preview img"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in-view");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  } else {
    sections.forEach((section) => section.classList.add("is-in-view"));
  }

  // Stagger sibling reveal items cleanly inside grids
  document.querySelectorAll(".skills-matrix, .projects-editorial").forEach((group) => {
    Array.from(group.children).forEach((child, idx) => {
      if (child.hasAttribute("data-reveal") && !child.hasAttribute("data-reveal-delay")) {
        child.setAttribute("data-reveal-delay", String(Math.min(idx * 70, 280)));
      }
    });
  });

  if (reducedMotion) return;

  // Ambient hover sheen tracking on editorial frames (desktop fine pointer only)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener(
      "pointermove",
      (event) => {
        const target = event.target instanceof Element ? event.target.closest(".editorial-frame") : null;
        if (!target) return;
        const rect = target.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        target.style.setProperty("--card-mx", `${(event.clientX - rect.left).toFixed(1)}px`);
        target.style.setProperty("--card-my", `${(event.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );
  }

  let ticking = false;
  let smoothScrollY = window.scrollY || 0;

  function applyDepthFrame() {
    const targetY = window.scrollY || window.pageYOffset || 0;
    const isDesktop = window.innerWidth >= 960;
    const viewH = window.innerHeight || 800;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - viewH);
    const progress = Math.max(0, Math.min(1, targetY / maxScroll));

    smoothScrollY += (targetY - smoothScrollY) * 0.22;
    if (Math.abs(targetY - smoothScrollY) < 0.35) {
      smoothScrollY = targetY;
    }

    const gridOffset = Math.max(-44, Math.min(44, -smoothScrollY * 0.038));
    const heroProgress = Math.min(smoothScrollY, 520);
    const contentDepth = isDesktop ? heroProgress * -0.045 : heroProgress * -0.02;
    const asideDepth = isDesktop ? heroProgress * 0.032 : 0;

    if (header) header.style.setProperty("--scroll-progress", progress.toFixed(4));
    if (gridBg) gridBg.style.setProperty("--grid-parallax", `${gridOffset.toFixed(2)}px`);
    if (heroContent) heroContent.style.setProperty("--hero-content-parallax", `${contentDepth.toFixed(2)}px`);
    if (heroAside) heroAside.style.setProperty("--hero-aside-parallax", `${asideDepth.toFixed(2)}px`);

    if (isDesktop || previewImgs.length <= 4) {
      for (let i = 0; i < previewImgs.length; i++) {
        const img = previewImgs[i];
        const box = img.parentElement ? img.parentElement.getBoundingClientRect() : null;
        if (!box || box.bottom < -60 || box.top > viewH + 60) continue;
        const centerRatio = (box.top + box.height * 0.5 - viewH * 0.5) / viewH;
        const shift = Math.max(-12, Math.min(12, centerRatio * -16));
        img.style.setProperty("--preview-parallax", `${shift.toFixed(2)}px`);
      }
    }

    if (Math.abs(targetY - smoothScrollY) >= 0.35) {
      window.requestAnimationFrame(applyDepthFrame);
    } else {
      ticking = false;
    }
  }

  function requestDepthUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(applyDepthFrame);
    }
  }

  window.addEventListener("scroll", requestDepthUpdate, { passive: true });
  window.addEventListener("resize", requestDepthUpdate, { passive: true });
  applyDepthFrame();
}

/* --------------------------------------------------------------------------
   5. Accessible Modal Helpers (Project Placeholders & Resume)
   -------------------------------------------------------------------------- */
function trapFocus(container, event) {
  const focusable = Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hidden && el.offsetParent !== null);

  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function openModal({ title, bodyHtml, footerNodes = [] }) {
  const overlay = document.getElementById("portfolio-modal");
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");
  const footerEl = document.getElementById("modal-footer");
  const closeBtn = document.getElementById("modal-close");

  if (!overlay || !titleEl || !bodyEl || !footerEl) return;

  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  titleEl.textContent = title;
  bodyEl.innerHTML = bodyHtml;
  footerEl.innerHTML = "";
  footerNodes.forEach((node) => footerEl.appendChild(node));

  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  closeBtn?.focus();

  function closeModal() {
    overlay.hidden = true;
    document.body.style.overflow = "";
    overlay.removeEventListener("click", handleBackdrop);
    document.removeEventListener("keydown", handleKeydown);
    previousFocus?.focus();
  }

  function handleBackdrop(event) {
    if (event.target === overlay) closeModal();
  }

  function handleKeydown(event) {
    if (event.key === "Escape") {
      closeModal();
      return;
    }
    if (event.key === "Tab") {
      trapFocus(overlay, event);
    }
  }

  closeBtn.onclick = closeModal;
  overlay.addEventListener("click", handleBackdrop);
  document.addEventListener("keydown", handleKeydown);

  return closeModal;
}

function initProjectPlaceholders() {
  const buttons = document.querySelectorAll(".project-placeholder-btn, .project-unavailable-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const projectName = btn.dataset.project || "Selected Project";
      const repoUrl = btn.dataset.repoUrl || "https://github.com/codex-rishabh";
      const deployUrl = btn.dataset.deployUrl || "";

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "btn btn-primary btn-sm";
      closeBtn.textContent = "Got It";

      const githubBtn = document.createElement("a");
      githubBtn.href = repoUrl;
      githubBtn.target = "_blank";
      githubBtn.rel = "noopener noreferrer";
      githubBtn.className = "btn btn-outline btn-sm";
      githubBtn.textContent = "Open GitHub Repository";

      const closeModal = openModal({
        title: `${projectName} — Live Demo Offline`,
        bodyHtml: `
          <p>
            The recorded deployment URL${deployUrl ? ` (<code>${escapeHtml(deployUrl)}</code>)` : ""} for
            <strong>${escapeHtml(projectName)}</strong> currently returns <strong>404 Not Found</strong>, so no
            broken live-demo redirect is linked.
          </p>
          <p>
            You can inspect the full FastAPI source code and Vercel deployment instructions directly in the verified
            GitHub repository.
          </p>
        `,
        footerNodes: [githubBtn, closeBtn]
      });

      closeBtn.addEventListener("click", () => closeModal?.());
    });
  });
}

function initScheduleMeeting() {
  const btn = document.getElementById("schedule-meeting-btn");
  const statusTag = document.getElementById("schedule-status-tag");
  if (!btn) return;

  const href = (btn.getAttribute("href") || "").trim();
  const isConfigured = /^https?:\/\/.+/i.test(href) && !/example\.com/i.test(href);

  if (statusTag) {
    statusTag.textContent = isConfigured ? "Available" : "Link Pending";
    statusTag.className = `status-tag ${isConfigured ? "status-tag--ok" : "status-tag--warn"}`;
  }

  if (isConfigured) return;

  btn.addEventListener("click", (event) => {
    event.preventDefault();

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn btn-primary btn-sm";
    closeBtn.textContent = "Got It";

    const mailBtn = document.createElement("a");
    mailBtn.href = "mailto:krishabh7928@gmail.com?subject=Meeting%20Request";
    mailBtn.className = "btn btn-outline btn-sm";
    mailBtn.textContent = "Email Instead";

    const closeModal = openModal({
      title: "Schedule a Meeting — Link Pending",
      bodyHtml: `
        <p>
          Your meeting scheduling URL has not been connected yet, so no fake booking link is opened.
        </p>
        <p>
          To activate this button, open <code>index.html</code> and replace
          <code>href="#schedule-meeting"</code> on <code>#schedule-meeting-btn</code> with your real scheduling
          page URL (such as Calendly, Cal.com, or Google Calendar booking).
        </p>
      `,
      footerNodes: [mailBtn, closeBtn]
    });

    closeBtn.addEventListener("click", () => closeModal?.());
  });
}

function initResumeModal() {
  const trigger = document.getElementById("open-resume-btn");
  if (!trigger) return;

  trigger.addEventListener("click", () => {
    const downloadBtn = document.createElement("button");
    downloadBtn.type = "button";
    downloadBtn.className = "btn btn-primary btn-sm";
    downloadBtn.textContent = "Download Resume Template (.html)";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn btn-outline btn-sm";
    closeBtn.textContent = "Close";

    const closeModal = openModal({
      title: "Resume Preview (Template)",
      bodyHtml: `
        <p>
          No PDF resume file has been uploaded yet. Below is an honest resume summary using your
          verified portfolio details.
        </p>
        <div class="resume-preview-box">
          <h4>Rishabh Kumar</h4>
          <p><strong>Role:</strong> Developer / Designer / Tech Enthusiast</p>
          <p><strong>Education:</strong> Bachelor of Technology (B.Tech) in Computer Science &amp; Engineering</p>
          <p><strong>Skills:</strong> HTML, CSS, JavaScript, C, C++, Git, GitHub, Responsive Web Design</p>
          <p><strong>Projects:</strong> Myntra Fashion — E-Commerce Web Application; College AI Assistant</p>
          <p><strong>GitHub:</strong> https://github.com/codex-rishabh</p>
          <p><strong>LinkedIn:</strong> https://www.linkedin.com/in/rishabhkumar-cse</p>
          <p><strong>Email:</strong> krishabh7928@gmail.com</p>
        </div>
      `,
      footerNodes: [closeBtn, downloadBtn]
    });

    closeBtn.addEventListener("click", () => closeModal?.());
    downloadBtn.addEventListener("click", downloadResumeTemplate);
  });
}

function downloadResumeTemplate() {
  const resumeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Rishabh Kumar — Resume Template</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 780px; margin: 40px auto; padding: 0 20px; color: #111827; line-height: 1.6; }
    h1 { margin-bottom: 4px; }
    h2 { border-bottom: 2px solid #ff2e93; padding-bottom: 4px; margin-top: 24px; font-size: 1.1rem; }
    .meta { color: #4b5563; margin-bottom: 18px; }
    .note { background: #f3f4f6; border: 1px solid #d1d5db; padding: 10px 14px; font-size: 0.9rem; }
  </style>
</head>
<body>
  <div class="note"><strong>Resume Template:</strong> Add your institution name and project links if desired before printing to PDF.</div>
  <h1>Rishabh Kumar</h1>
  <p class="meta">Developer / Designer / Tech Enthusiast | GitHub: https://github.com/codex-rishabh | LinkedIn: https://www.linkedin.com/in/rishabhkumar-cse | Email: krishabh7928@gmail.com</p>
  <h2>Education</h2>
  <p><strong>Bachelor of Technology (B.Tech) in Computer Science &amp; Engineering</strong></p>
  <h2>Technical Skills</h2>
  <p>HTML, CSS, JavaScript, C, C++, Git, GitHub, Responsive Web Design</p>
  <h2>Projects</h2>
  <ul>
    <li><strong>Myntra Fashion — E-Commerce Web Application</strong> (HTML5, CSS3, JavaScript, Responsive Design)</li>
    <li><strong>College AI Assistant</strong> (HTML5, CSS3, JavaScript, UI Design)</li>
  </ul>
</body>
</html>`;

  const blob = new Blob([resumeHtml], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Rishabh-Kumar-Resume-Template.html";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

/* --------------------------------------------------------------------------
   6. Live GitHub Profile & Repository Showcase (codex-rishabh)
   -------------------------------------------------------------------------- */
async function initGitHubShowcase(username) {
  const heroPortraitImg = document.getElementById("hero-portrait-img");
  const statusPill = document.getElementById("github-status-pill");
  const reposGrid = document.getElementById("github-repos-grid");
  const statsContainer = document.getElementById("github-stats");
  const avatarContainer = document.getElementById("github-avatar");
  const displayNameEl = document.getElementById("github-display-name");
  const bioEl = document.getElementById("github-bio");
  const statRepos = document.getElementById("stat-repos");
  const statFollowers = document.getElementById("stat-followers");
  const statFollowing = document.getElementById("stat-following");

  if (!reposGrid || !statusPill) return;

  const cacheKey = `gh_showcase_${username}`;
  const cacheTtlMs = 10 * 60 * 1000;

  function readCache() {
    try {
      const raw = window.sessionStorage.getItem(cacheKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.timestamp !== "number" || !parsed.profile) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function writeCache(profile, repos) {
    try {
      window.sessionStorage.setItem(
        cacheKey,
        JSON.stringify({ timestamp: Date.now(), profile, repos })
      );
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }

  function renderGitHubData(profile, repos, fromCache = false) {
    if (profile.name && displayNameEl) {
      displayNameEl.textContent = profile.name;
    }

    if (profile.bio && bioEl) {
      bioEl.textContent = profile.bio;
    }

    if (profile.avatar_url) {
      if (heroPortraitImg && heroPortraitImg.src !== profile.avatar_url) {
        heroPortraitImg.src = profile.avatar_url;
      }
      if (avatarContainer) {
        avatarContainer.innerHTML = `<img src="${escapeHtml(profile.avatar_url)}" alt="${escapeHtml(username)} GitHub avatar" width="60" height="60" loading="lazy" decoding="async">`;
      }
    }

    if (statsContainer && typeof profile.public_repos === "number") {
      statRepos.textContent = String(profile.public_repos);
      statFollowers.textContent = String(profile.followers ?? 0);
      statFollowing.textContent = String(profile.following ?? 0);
      statsContainer.hidden = false;
    }

    if (Array.isArray(repos) && repos.length > 0) {
      statusPill.textContent = fromCache
        ? `SHOWING ${repos.length} PUBLIC REPOSITORIES (CACHED)`
        : `SHOWING ${repos.length} PUBLIC REPOSITORIES`;
      reposGrid.innerHTML = repos
        .map((repo) => {
          const lang = repo.language || "Repository";
          const desc = repo.description || "No repository description provided yet.";
          const stars = typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0;
          const forks = typeof repo.forks_count === "number" ? repo.forks_count : 0;

          return `
            <article class="editorial-frame repo-card">
              <div class="repo-card__head">
                <h4 class="repo-card__title">${escapeHtml(repo.name)}</h4>
                <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                  View &nearr;
                </a>
              </div>
              <p class="repo-card__desc">${escapeHtml(desc)}</p>
              <div class="repo-card__meta">
                <span class="repo-lang">
                  <span class="repo-lang__dot" aria-hidden="true"></span>
                  <span>${escapeHtml(lang)}</span>
                </span>
                <span>★ ${stars} &nbsp;/&nbsp; Forks ${forks}</span>
              </div>
            </article>
          `;
        })
        .join("");
    } else {
      statusPill.textContent = "PROFILE CONNECTED • 0 PUBLIC REPOS";
      reposGrid.innerHTML = `
        <div class="editorial-frame repo-fallback">
          <p>No public repositories were returned for <strong>@${escapeHtml(username)}</strong> yet.</p>
          <a href="https://github.com/${encodeURIComponent(username)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            Open GitHub Profile &nearr;
          </a>
        </div>
      `;
    }
  }

  const cached = readCache();
  if (cached && Date.now() - cached.timestamp < cacheTtlMs) {
    renderGitHubData(cached.profile, cached.repos, true);
    return;
  }

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: { Accept: "application/vnd.github+json" }
      }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`, {
        headers: { Accept: "application/vnd.github+json" }
      })
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded with status ${profileRes.status}/${reposRes.status}`);
    }

    const profile = await profileRes.json();
    const repos = await reposRes.json();

    writeCache(profile, repos);
    renderGitHubData(profile, repos, false);
  } catch (error) {
    if (cached && cached.profile) {
      renderGitHubData(cached.profile, cached.repos, true);
      return;
    }
    statusPill.textContent = "LIVE STATS UNAVAILABLE OFFLINE";
    reposGrid.innerHTML = `
      <div class="editorial-frame repo-fallback">
        <p>
          Live GitHub repository data could not be retrieved right now. No placeholder statistics are displayed.
        </p>
        <a href="https://github.com/${encodeURIComponent(username)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          View @${escapeHtml(username)} on GitHub &nearr;
        </a>
      </div>
    `;
  }
}

/* --------------------------------------------------------------------------
   7. Shared EmailJS Configuration & Form Controller
   -------------------------------------------------------------------------- */
const EMAILJS_CONFIG = {
  serviceId: "service_jr8ara4",
  templateId: "template_q9xem9t",
  publicKey: "Dqtj5NALfY3kEJA6W"
};

let isEmailJsInitialized = false;

function ensureEmailJsReady() {
  const client = window.emailjs;
  if (!client || typeof client.send !== "function") {
    return null;
  }
  if (!isEmailJsInitialized && typeof client.init === "function") {
    client.init({ publicKey: EMAILJS_CONFIG.publicKey });
    isEmailJsInitialized = true;
  }
  return client;
}

function validateEmailAddress(val, emptyMessage) {
  if (!val) return emptyMessage;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(val)) return "Please enter a valid email address.";
  return "";
}

function wireEmailJsForm({
  formId,
  feedbackId,
  fields,
  loadingButtonText,
  loadingMessage,
  buildTemplateParams,
  buildSuccessMessage,
  fallbackErrorHint
}) {
  const form = document.getElementById(formId);
  if (!form) return;

  ensureEmailJsReady();

  const feedback = document.getElementById(feedbackId);
  const submitBtn = form.querySelector('button[type="submit"]');
  const defaultBtnHtml = submitBtn ? submitBtn.innerHTML : "";
  let isSubmitting = false;

  function setFeedback(type, message) {
    if (!feedback) return;
    feedback.hidden = false;
    feedback.className = `form-feedback is-${type}`;
    feedback.textContent = message;
  }

  function validateField(key) {
    const field = fields[key];
    if (!field?.input || !field.error) return true;
    const message = field.validate(field.input.value.trim());
    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  }

  Object.keys(fields).forEach((key) => {
    const { input } = fields[key];
    if (!input) return;

    input.addEventListener("blur", () => validateField(key));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        validateField(key);
      }
      if (feedback && !feedback.hidden && feedback.classList.contains("is-error")) {
        feedback.hidden = true;
      }
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const results = Object.keys(fields).map((key) => validateField(key));
    const isValid = results.every(Boolean);

    if (!isValid) {
      const firstInvalid = Object.values(fields).find(
        (f) => f.input?.getAttribute("aria-invalid") === "true"
      );
      firstInvalid?.input?.focus();
      setFeedback("error", "Please fix the highlighted fields before sending.");
      return;
    }

    const emailJsClient = ensureEmailJsReady();
    if (!emailJsClient) {
      setFeedback(
        "error",
        "EmailJS SDK could not be loaded. Check your internet connection or script blockers, or email krishabh7928@gmail.com directly."
      );
      return;
    }

    const values = Object.fromEntries(
      Object.entries(fields).map(([key, field]) => [key, field.input.value.trim()])
    );
    const templateParams = buildTemplateParams(values);
    const templateId = (form.dataset.templateId || EMAILJS_CONFIG.templateId).trim();

    isSubmitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
      submitBtn.textContent = loadingButtonText;
    }
    setFeedback("loading", loadingMessage);

    try {
      const response = await emailJsClient.send(
        EMAILJS_CONFIG.serviceId,
        templateId,
        templateParams,
        { publicKey: EMAILJS_CONFIG.publicKey }
      );

      if (!response || response.status !== 200) {
        throw new Error(
          (response && typeof response.text === "string" && response.text) ||
            "EmailJS did not confirm message delivery."
        );
      }

      setFeedback("success", buildSuccessMessage(templateParams));
      form.reset();
      Object.values(fields).forEach((field) => {
        field.input?.setAttribute("aria-invalid", "false");
        if (field.error) field.error.textContent = "";
      });
    } catch (error) {
      const detail =
        (error && typeof error.text === "string" && error.text) ||
        (error && typeof error.message === "string" && error.message) ||
        "";
      const detailSuffix = detail ? ` (${detail})` : "";
      setFeedback("error", `Unable to send email right now${detailSuffix}. ${fallbackErrorHint}`);
    } finally {
      isSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
        submitBtn.innerHTML = defaultBtnHtml;
      }
    }
  });
}

function initContactForm() {
  wireEmailJsForm({
    formId: "contact-form",
    feedbackId: "form-feedback",
    fields: {
      name: {
        input: document.getElementById("contact-name"),
        error: document.getElementById("name-error"),
        validate: (val) => {
          if (!val) return "Please enter your name.";
          if (val.length < 2) return "Name must be at least 2 characters.";
          return "";
        }
      },
      email: {
        input: document.getElementById("contact-email"),
        error: document.getElementById("email-error"),
        validate: (val) => validateEmailAddress(val, "Please enter your email address.")
      },
      subject: {
        input: document.getElementById("contact-subject"),
        error: document.getElementById("subject-error"),
        validate: (val) => {
          if (!val) return "Please enter a subject.";
          if (val.length < 3) return "Subject must be at least 3 characters.";
          return "";
        }
      },
      message: {
        input: document.getElementById("contact-message"),
        error: document.getElementById("message-error"),
        validate: (val) => {
          if (!val) return "Please enter your message.";
          if (val.length < 10) return "Message must be at least 10 characters.";
          return "";
        }
      }
    },
    loadingButtonText: "Sending...",
    loadingMessage: "Sending your message...",
    buildTemplateParams: (vals) => ({
      to_email: "krishabh7928@gmail.com",
      from_name: vals.name,
      from_email: vals.email,
      subject: vals.subject,
      message: vals.message
    }),
    buildSuccessMessage: (params) =>
      `Message sent successfully! Thank you, ${params.from_name} — your message has been delivered to krishabh7928@gmail.com.`,
    fallbackErrorHint: "Please try again or email krishabh7928@gmail.com directly."
  });
}

/* --------------------------------------------------------------------------
   8. Separate Direct Send Email Feature ({{to_email}} via EmailJS)
   -------------------------------------------------------------------------- */
function initSendEmailForm() {
  wireEmailJsForm({
    formId: "send-email-form",
    feedbackId: "dispatch-feedback",
    fields: {
      to_email: {
        input: document.getElementById("dispatch-to-email"),
        error: document.getElementById("dispatch-to-error"),
        validate: (val) => validateEmailAddress(val, "Please enter a recipient email address.")
      },
      from_name: {
        input: document.getElementById("dispatch-from-name"),
        error: document.getElementById("dispatch-from-name-error"),
        validate: (val) => {
          if (!val) return "Please enter the sender name.";
          if (val.length < 2) return "Sender name must be at least 2 characters.";
          return "";
        }
      },
      from_email: {
        input: document.getElementById("dispatch-from-email"),
        error: document.getElementById("dispatch-from-email-error"),
        validate: (val) => validateEmailAddress(val, "Please enter the sender email address.")
      },
      subject: {
        input: document.getElementById("dispatch-subject"),
        error: document.getElementById("dispatch-subject-error"),
        validate: (val) => {
          if (!val) return "Please enter a subject.";
          if (val.length < 3) return "Subject must be at least 3 characters.";
          return "";
        }
      },
      message: {
        input: document.getElementById("dispatch-message"),
        error: document.getElementById("dispatch-message-error"),
        validate: (val) => {
          if (!val) return "Please enter your message.";
          if (val.length < 10) return "Message must be at least 10 characters.";
          return "";
        }
      }
    },
    loadingButtonText: "Sending Email...",
    loadingMessage: "Sending email via EmailJS...",
    buildTemplateParams: (vals) => ({
      to_email: vals.to_email,
      from_name: vals.from_name,
      from_email: vals.from_email,
      subject: vals.subject,
      message: vals.message
    }),
    buildSuccessMessage: (params) =>
      `Email sent successfully to ${params.to_email}!`,
    fallbackErrorHint:
      "Confirm your EmailJS template uses {{to_email}} as the recipient address and try again."
  });
}

/* --------------------------------------------------------------------------
   8. Multicolor Neon Cursor & Continuous Mobile Finger-Ribbon Animation
   -------------------------------------------------------------------------- */
function initPinkCursorTrail() {
  const canvas = document.getElementById("cursor-trail");
  if (!canvas) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.style.display = "none";
    return;
  }

  if (canvas._trailInit) return;
  canvas._trailInit = true;

  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const maxAgeMs = 420;
  const maxTouchAgeMs = 820;
  const maxTouchPoints = isCoarsePointer ? 48 : 150;
  const points = [];

  // Pre-computed 72-bucket HSL lookup tables (eliminates per-frame hsla string GC on mobile)
  const HUE_BUCKETS = 72;
  const touchOuterColors = new Array(HUE_BUCKETS);
  const touchInnerColors = new Array(HUE_BUCKETS);
  for (let i = 0; i < HUE_BUCKETS; i++) {
    const deg = i * 5;
    touchOuterColors[i] = `hsl(${deg}, 100%, 40%)`;
    touchInnerColors[i] = `hsl(${deg}, 100%, 54%)`;
  }

  let width = 0;
  let height = 0;
  let targetX = -100;
  let targetY = -100;
  let headX = -100;
  let headY = -100;
  let hue = 328;
  let hasMousePointer = false;
  let isTouchActive = false;
  let isTouchHeld = false;
  let physicalTouchDown = false;
  let isScrollTracking = false;
  let scrollDirty = false;
  let holdStrength = 0;
  let inputMode = "mouse";
  let activeTouchPointerId = null;
  let activeTouchId = null;
  let lastTouchAt = 0;
  let lastStrokeStartAt = 0;
  let lastTouchSampleAt = 0;
  let lastMouseAt = 0;
  let lastFrameAt = performance.now();
  let lastScrollX = window.scrollX || window.pageXOffset || 0;
  let lastScrollY = window.scrollY || window.pageYOffset || 0;
  let pendingTrailResize = false;
  let isPageVisible = true;
  let rafId = 0;

  function resizeCanvas(force = false) {
    const newW = window.innerWidth || 390;
    const newH = window.innerHeight || 844;
    if (
      !force &&
      isCoarsePointer &&
      width > 0 &&
      Math.abs(newW - width) < 2 &&
      (physicalTouchDown || isTouchActive || isScrollTracking || scrollDirty)
    ) {
      // Skip GPU backing store reallocation on Chrome URL-bar height shifts while dragging/scrolling
      pendingTrailResize = true;
      return;
    }
    pendingTrailResize = false;
    const dpr = isCoarsePointer ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    width = newW;
    height = newH;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnRipple(x, y, rippleHue) {
    const ripple = document.createElement("span");
    const h = rippleHue.toFixed(1);
    ripple.className = "cursor-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.borderColor = `hsla(${h}, 100%, 52%, 0.96)`;
    ripple.style.boxShadow = `0 0 18px hsla(${h}, 100%, 48%, 0.84)`;
    document.body.appendChild(ripple);

    const cleanup = () => ripple.remove();
    ripple.addEventListener("animationend", cleanup, { once: true });
    window.setTimeout(cleanup, 420);
  }

  function trimTouchPoints() {
    if (points.length > maxTouchPoints) {
      points.splice(0, points.length - maxTouchPoints);
    }
  }

  function appendInterpolatedPath(fromX, fromY, toX, toY, now) {
    const dx = toX - fromX;
    const dy = toY - fromY;
    const dist = Math.hypot(dx, dy);
    if (dist < 1.0) return;

    const spacing = isCoarsePointer ? 9 : 6;
    const maxSteps = isCoarsePointer ? 18 : 28;
    const steps = Math.min(maxSteps, Math.max(1, Math.ceil(dist / spacing)));
    const stepDist = dist / steps;
    const stepHue = Math.min(10, Math.max(1.2, stepDist * 0.55));

    for (let s = 1; s <= steps; s++) {
      const ratio = s / steps;
      hue = (hue + stepHue) % 360;
      points.push({
        x: fromX + dx * ratio,
        y: fromY + dy * ratio,
        t: now,
        hue,
        touch: true,
        breakBefore: false
      });
    }
    trimTouchPoints();
  }

  function startTouchStroke(x, y, now) {
    targetX = x;
    targetY = y;
    headX = x;
    headY = y;
    hue = (hue + 67) % 360;
    lastStrokeStartAt = now;
    lastTouchSampleAt = now;
    points.push({ x: headX, y: headY, t: now, hue, touch: true, breakBefore: true });
    trimTouchPoints();
  }

  function pushTouchSample(x, y, now) {
    if (now - lastTouchSampleAt < 4 && Math.hypot(x - targetX, y - targetY) < 1) {
      return;
    }
    lastTouchSampleAt = now;
    targetX = x;
    targetY = y;

    const last = points[points.length - 1];
    if (!last || !last.touch) {
      startTouchStroke(x, y, now);
      return;
    }

    const fromX = headX;
    const fromY = headY;
    const dist = Math.hypot(x - fromX, y - fromY);
    if (dist >= 1.0) {
      appendInterpolatedPath(fromX, fromY, x, y, now);
      headX = x;
      headY = y;
    }
  }

  function renderTrail(now) {
    if (!isPageVisible) {
      rafId = 0;
      return;
    }
    if (width === 0 || height === 0) {
      resizeCanvas(true);
    }

    const dt = Math.min(40, Math.max(4, now - lastFrameAt));
    lastFrameAt = now;

    // Separate scroll delta processing from scroll event listener -> run once per rAF
    if (scrollDirty) {
      scrollDirty = false;
      const curScrollX = window.scrollX || window.pageXOffset || 0;
      const curScrollY = window.scrollY || window.pageYOffset || 0;
      const dxScroll = curScrollX - lastScrollX;
      const dyScroll = curScrollY - lastScrollY;
      lastScrollX = curScrollX;
      lastScrollY = curScrollY;

      if (Math.abs(dxScroll) >= 0.25 || Math.abs(dyScroll) >= 0.25) {
        for (let i = 0; i < points.length; i++) {
          if (points[i].touch) {
            points[i].x -= dxScroll;
            points[i].y -= dyScroll;
          }
        }

        const isRecentTouchScroll =
          inputMode === "touch" &&
          (physicalTouchDown || isTouchActive || isTouchHeld || isScrollTracking);

        if (isRecentTouchScroll && headX > -50 && headY > -50) {
          lastTouchAt = now;
          const last = points[points.length - 1];
          if (last && last.touch && !last.breakBefore) {
            appendInterpolatedPath(last.x, last.y, headX, headY, now);
          } else {
            const originX = headX - dxScroll;
            const originY = headY - dyScroll;
            points.push({ x: originX, y: originY, t: now, hue, touch: true, breakBefore: true });
            appendInterpolatedPath(originX, originY, headX, headY, now);
          }
        }
      }
    }

    if (pendingTrailResize && !physicalTouchDown && !isTouchActive && now - lastTouchAt > 180) {
      resizeCanvas(true);
    }

    if (inputMode === "mouse" && hasMousePointer) {
      const dx = targetX - headX;
      const dy = targetY - headY;
      const dist = Math.hypot(dx, dy);

      if (dist >= 0.5) {
        headX += dx * 0.52;
        headY += dy * 0.52;
        hue = (hue + Math.min(14, Math.max(3.2, dist * 0.36))) % 360;
        const last = points[points.length - 1];
        if (!last || last.breakBefore || Math.hypot(headX - last.x, headY - last.y) >= 1.4) {
          points.push({ x: headX, y: headY, t: now, hue, touch: false, breakBefore: false });
          if (points.length > 46) points.shift();
        }
      }
    } else if (inputMode === "touch" && (isTouchActive || isScrollTracking || physicalTouchDown)) {
      const dist = Math.hypot(targetX - headX, targetY - headY);
      if (dist >= 1.0) {
        appendInterpolatedPath(headX, headY, targetX, targetY, now);
        headX = targetX;
        headY = targetY;
      } else if (isTouchHeld || physicalTouchDown) {
        // Stationary hold: continuously cycle rich colors on the live finger glow
        hue = (hue + dt * 0.12) % 360;
      }

      if (isScrollTracking && !isTouchActive && !physicalTouchDown && now - lastTouchAt > 900) {
        isScrollTracking = false;
      }
    }

    if (inputMode === "touch" && (isTouchHeld || isTouchActive || physicalTouchDown)) {
      holdStrength += (1 - holdStrength) * (1 - Math.exp(-dt * 0.016));
    } else {
      holdStrength *= Math.exp(-dt * 0.01);
      if (holdStrength < 0.02) holdStrength = 0;
    }

    let dropCount = 0;
    while (
      dropCount < points.length &&
      now - points[dropCount].t > (points[dropCount].touch ? maxTouchAgeMs : maxAgeMs)
    ) {
      dropCount++;
    }
    if (dropCount > 0) {
      points.splice(0, dropCount);
    }

    ctx.clearRect(0, 0, width, height);

    if (points.length > 1) {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        if (p1.breakBefore) continue;

        const next = points[i + 1] && !points[i + 1].breakBefore ? points[i + 1] : p1;
        const midX = (p1.x + next.x) * 0.5;
        const midY = (p1.y + next.y) * 0.5;
        const prevMidX = i === 1 || p0.breakBefore ? p0.x : (p0.x + p1.x) * 0.5;
        const prevMidY = i === 1 || p0.breakBefore ? p0.y : (p0.y + p1.y) * 0.5;

        const ageLimit = p1.touch ? maxTouchAgeMs : maxAgeMs;
        const life = Math.max(0, 1 - (now - p1.t) / ageLimit);
        const progress = i / (points.length - 1);
        const alpha = Math.pow(life, 1.15) * (0.28 + 0.72 * progress);

        if (p1.touch) {
          const touchWidth = 5.4 + 10.2 * progress * life;
          const hIdxOuter = Math.floor(((p1.hue % 360) + 360) % 360 / 5) % HUE_BUCKETS;
          const hIdxInner = (hIdxOuter + 6) % HUE_BUCKETS;

          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);

          ctx.globalAlpha = Math.min(1, alpha * 0.44);
          ctx.strokeStyle = touchOuterColors[hIdxOuter];
          ctx.lineWidth = touchWidth * 1.85;
          ctx.stroke();

          ctx.globalAlpha = Math.min(0.98, alpha);
          ctx.strokeStyle = touchInnerColors[hIdxInner];
          ctx.lineWidth = Math.max(2.6, touchWidth * 0.72);
          ctx.stroke();
        } else {
          ctx.globalAlpha = 1;
          const pointHue = p1.hue.toFixed(1);
          const lineWidth = 2.8 + 6.4 * progress * life;

          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
          ctx.strokeStyle = `hsla(${pointHue}, 100%, 46%, ${Math.min(0.96, alpha).toFixed(3)})`;
          ctx.lineWidth = lineWidth;
          ctx.shadowColor = `hsla(${pointHue}, 100%, 48%, 0.92)`;
          ctx.shadowBlur = 18;
          ctx.stroke();

          ctx.shadowBlur = 0;
          ctx.strokeStyle = `hsla(${((p1.hue + 14) % 360).toFixed(1)}, 100%, 58%, ${(alpha * 0.84).toFixed(3)})`;
          ctx.lineWidth = Math.max(1.5, lineWidth * 0.5);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      if (inputMode === "mouse" && points.length > 0) {
        const tip = points[points.length - 1];
        if (!tip.touch) {
          const tipLife = Math.max(0, 1 - (now - tip.t) / maxAgeMs);
          if (tipLife > 0.05) {
            const tipHue = tip.hue.toFixed(1);
            ctx.shadowColor = `hsla(${tipHue}, 100%, 50%, 0.95)`;
            ctx.shadowBlur = 16;
            ctx.beginPath();
            ctx.arc(tip.x, tip.y, 4.2 * tipLife + 1.2, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${tipHue}, 100%, 54%, ${(0.9 * tipLife).toFixed(3)})`;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }
    }

    // Smooth continuous glow at finger tip while touching / holding (blends directly into the ribbon head)
    if (holdStrength > 0.02 && headX > -50 && headY > -50) {
      const pulse = 0.5 + 0.5 * Math.sin(now * 0.007);
      const hIdx = Math.floor(((hue % 360) + 360) % 360 / 5) % HUE_BUCKETS;

      ctx.globalAlpha = 0.28 * holdStrength;
      ctx.beginPath();
      ctx.arc(headX, headY, 16 + pulse * 8, 0, Math.PI * 2);
      ctx.fillStyle = touchOuterColors[hIdx];
      ctx.fill();

      ctx.globalAlpha = 0.54 * holdStrength;
      ctx.beginPath();
      ctx.arc(headX, headY, 9.5 + pulse * 3.5, 0, Math.PI * 2);
      ctx.fillStyle = touchOuterColors[(hIdx + 5) % HUE_BUCKETS];
      ctx.fill();

      ctx.globalAlpha = 0.95 * holdStrength;
      ctx.beginPath();
      ctx.arc(headX, headY, 4.8 + pulse * 1.6, 0, Math.PI * 2);
      ctx.fillStyle = touchInnerColors[(hIdx + 10) % HUE_BUCKETS];
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    const activeMouse =
      inputMode === "mouse" && hasMousePointer && Math.hypot(targetX - headX, targetY - headY) >= 0.5;
    if (points.length > 1 || isTouchActive || isTouchHeld || physicalTouchDown || holdStrength > 0.02 || activeMouse || scrollDirty) {
      rafId = window.requestAnimationFrame(renderTrail);
    } else {
      points.length = 0;
      ctx.clearRect(0, 0, width, height);
      rafId = 0;
    }
  }

  function scheduleTrail() {
    if (!rafId) {
      lastFrameAt = performance.now();
      rafId = window.requestAnimationFrame(renderTrail);
    }
  }

  // Unified Pointer Events: handles both Desktop Mouse/Pen AND Mobile Finger Touch
  document.addEventListener(
    "pointerdown",
    (event) => {
      const now = performance.now();

      if (event.pointerType === "touch") {
        const alreadyStarted = (isTouchActive || physicalTouchDown) && now - lastStrokeStartAt < 45;

        inputMode = "touch";
        activeTouchPointerId = event.pointerId;
        isTouchActive = true;
        isTouchHeld = true;
        isScrollTracking = false;
        holdStrength = 0.88;
        lastTouchAt = now;

        if (!alreadyStarted) {
          startTouchStroke(event.clientX, event.clientY, now);
          renderTrail(now);
        } else {
          pushTouchSample(event.clientX, event.clientY, now);
        }
        scheduleTrail();
        return;
      }

      if (event.button !== 0) return;
      inputMode = "mouse";
      isTouchActive = false;
      isTouchHeld = false;
      physicalTouchDown = false;
      lastMouseAt = now;
      spawnRipple(event.clientX, event.clientY, hue);
    },
    { passive: true, capture: true }
  );

  document.addEventListener(
    "pointermove",
    (event) => {
      const now = performance.now();

      if (event.pointerType === "touch") {
        if (activeTouchPointerId !== null && event.pointerId !== activeTouchPointerId) return;

        inputMode = "touch";
        activeTouchPointerId = event.pointerId;
        isTouchActive = true;
        isTouchHeld = true;
        isScrollTracking = false;
        lastTouchAt = now;

        const samples =
          typeof event.getCoalescedEvents === "function" ? event.getCoalescedEvents() : null;
        if (samples && samples.length > 0) {
          for (let i = 0; i < samples.length; i++) {
            pushTouchSample(samples[i].clientX, samples[i].clientY, now);
          }
        } else {
          pushTouchSample(event.clientX, event.clientY, now);
        }

        scheduleTrail();
        return;
      }

      inputMode = "mouse";
      isTouchActive = false;
      isTouchHeld = false;
      physicalTouchDown = false;
      lastMouseAt = now;
      targetX = event.clientX;
      targetY = event.clientY;

      if (!hasMousePointer) {
        headX = targetX;
        headY = targetY;
        hasMousePointer = true;
        hue = (hue + 38) % 360;
        points.push({ x: headX, y: headY, t: now, hue, touch: false, breakBefore: true });
      }

      scheduleTrail();
    },
    { passive: true, capture: true }
  );

  const handleTouchPointerEnd = (event) => {
    if (event.pointerType !== "touch") return;
    if (activeTouchPointerId !== null && event.pointerId !== activeTouchPointerId) return;

    const now = performance.now();
    activeTouchPointerId = null;
    lastTouchAt = now;

    if (event.type === "pointercancel") {
      isScrollTracking = true;
      if (!physicalTouchDown) {
        isTouchActive = false;
        isTouchHeld = false;
      }
    } else {
      physicalTouchDown = false;
      isTouchActive = false;
      isTouchHeld = false;
      isScrollTracking = false;
    }
    scheduleTrail();
  };

  document.addEventListener("pointerup", handleTouchPointerEnd, { passive: true, capture: true });
  document.addEventListener("pointercancel", handleTouchPointerEnd, { passive: true, capture: true });

  // Passive Touch/Scroll Continuity Bridge for Android Chrome & iOS Safari
  document.addEventListener(
    "touchstart",
    (event) => {
      if (!event.touches || event.touches.length === 0) return;
      const touch = event.changedTouches?.[0] || event.touches[0];
      const now = performance.now();
      const alreadyStarted = (isTouchActive || physicalTouchDown) && now - lastStrokeStartAt < 45;

      activeTouchId = touch.identifier;
      physicalTouchDown = true;
      inputMode = "touch";
      isTouchActive = true;
      isTouchHeld = true;
      isScrollTracking = false;
      holdStrength = Math.max(holdStrength, 0.88);
      lastTouchAt = now;

      if (!alreadyStarted) {
        startTouchStroke(touch.clientX, touch.clientY, now);
      } else {
        pushTouchSample(touch.clientX, touch.clientY, now);
      }
      scheduleTrail();
    },
    { passive: true, capture: true }
  );

  document.addEventListener(
    "touchmove",
    (event) => {
      if (!event.touches || event.touches.length === 0) return;
      let touch = null;
      for (let i = 0; i < event.touches.length; i++) {
        if (event.touches[i].identifier === activeTouchId) {
          touch = event.touches[i];
          break;
        }
      }
      if (!touch) {
        touch = event.touches[0];
        activeTouchId = touch.identifier;
      }

      const now = performance.now();
      inputMode = "touch";
      physicalTouchDown = true;
      isTouchActive = true;
      isTouchHeld = true;
      lastTouchAt = now;
      pushTouchSample(touch.clientX, touch.clientY, now);
      scheduleTrail();
    },
    { passive: true, capture: true }
  );

  const endTouchFallback = (event) => {
    if (event.touches && event.touches.length > 0) {
      const remaining = event.touches[0];
      activeTouchId = remaining.identifier;
      physicalTouchDown = true;
      targetX = remaining.clientX;
      targetY = remaining.clientY;
      return;
    }
    activeTouchId = null;
    physicalTouchDown = false;
    isTouchActive = false;
    isTouchHeld = false;
    lastTouchAt = performance.now();
    if (event.type === "touchend") {
      isScrollTracking = false;
    }
  };

  document.addEventListener("touchend", endTouchFallback, { passive: true, capture: true });
  document.addEventListener(
    "touchcancel",
    (event) => {
      if (!event.touches || event.touches.length === 0) {
        activeTouchId = null;
        physicalTouchDown = false;
        isTouchActive = false;
        isTouchHeld = false;
        isScrollTracking = true;
        lastTouchAt = performance.now();
      }
    },
    { passive: true, capture: true }
  );

  window.addEventListener(
    "scroll",
    () => {
      scrollDirty = true;
      const now = performance.now();
      const isRecentTouchScroll =
        inputMode === "touch" &&
        (physicalTouchDown || isTouchActive || isTouchHeld || isScrollTracking);

      if (isRecentTouchScroll && headX > -50 && headY > -50) {
        lastTouchAt = now;
        scheduleTrail();
      }
    },
    { passive: true }
  );

  const clearTrail = () => {
    hasMousePointer = false;
    physicalTouchDown = false;
    isTouchActive = false;
    isTouchHeld = false;
    isScrollTracking = false;
    activeTouchPointerId = null;
  };

  document.documentElement.addEventListener("mouseleave", () => {
    hasMousePointer = false;
  });
  window.addEventListener("blur", clearTrail);
  document.addEventListener("visibilitychange", () => {
    isPageVisible = !document.hidden;
    if (!isPageVisible && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });
  window.addEventListener("pagehide", () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });
  window.addEventListener("resize", () => resizeCanvas(false), { passive: true });
  window.addEventListener("orientationchange", () => resizeCanvas(true), { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", () => resizeCanvas(false), { passive: true });
  }
  resizeCanvas(true);
}

/* --------------------------------------------------------------------------
   9. Flying 3D Phylo Mascot: Wingbeats, Sparkle Trail, Gaze & Reactive Flight
   -------------------------------------------------------------------------- */
function initPsychoCharacter() {
  const stage = document.getElementById("psycho-companion");
  const perch = document.getElementById("phylo-perch");
  const sparkleCanvas = document.getElementById("phylo-sparkle-canvas");
  const floatGroup = document.getElementById("psycho-float-group");
  const wingLeft = document.getElementById("phylo-wing-l");
  const wingRight = document.getElementById("phylo-wing-r");
  const head = document.getElementById("psycho-head");
  const body = document.getElementById("psycho-body");
  const armLeft = document.getElementById("psycho-arm-l");
  const armRight = document.getElementById("psycho-arm-r");
  const eyeLeft = document.getElementById("psycho-eye-l");
  const eyeRight = document.getElementById("psycho-eye-r");
  const browLeft = document.getElementById("psycho-brow-l");
  const browRight = document.getElementById("psycho-brow-r");
  const brows = document.getElementById("psycho-brows");
  const mouth = document.getElementById("psycho-mouth");
  const blush = document.getElementById("phylo-blush");
  const wings = document.getElementById("phylo-wings");
  const pupilLeft = document.getElementById("psycho-pupil-l");
  const pupilRight = document.getElementById("psycho-pupil-r");
  if (!stage || !head || !pupilLeft || !pupilRight) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (sparkleCanvas) sparkleCanvas.style.display = "none";
    return;
  }

  const sparkleCtx = sparkleCanvas ? sparkleCanvas.getContext("2d") : null;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const maxSparkles = isCoarsePointer ? 24 : 68;

  // Pre-allocated sparkle object pool (zero per-frame GC allocation on mobile)
  const sparklePool = new Array(maxSparkles);
  for (let i = 0; i < maxSparkles; i++) {
    sparklePool[i] = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 3,
      hueIdx: 0,
      rot: 0,
      vRot: 0,
      star: false,
      born: 0,
      maxLife: 700
    };
  }
  let poolCursor = 0;

  // Pre-computed 72-bucket HSL palette (zero per-frame hsla string allocation)
  const HUE_BUCKETS = 72;
  const haloColors = new Array(HUE_BUCKETS);
  const coreColors = new Array(HUE_BUCKETS);
  const starColors = new Array(HUE_BUCKETS);
  for (let i = 0; i < HUE_BUCKETS; i++) {
    const deg = i * 5;
    haloColors[i] = `hsl(${deg}, 100%, 54%)`;
    coreColors[i] = `hsl(${deg}, 100%, 64%)`;
    starColors[i] = `hsl(${deg}, 100%, 72%)`;
  }

  let sparkleWidth = window.innerWidth || 390;
  let sparkleHeight = window.innerHeight || 844;
  let viewW = sparkleWidth;
  let viewH = sparkleHeight;
  let sparkleHue = 190;
  let lastIdleSparkleAt = 0;
  let avgFrameDt = 16.67;
  let perfTier = 1; // 1 = full quality, 0.55 = adaptive lighter mode if FPS drops
  let canvasNeedsClear = false;
  let pendingResize = false;

  function resizeSparkleCanvas(force = false) {
    if (!sparkleCanvas || !sparkleCtx) return;
    const newW = window.innerWidth || 390;
    const newH = window.innerHeight || 844;
    viewW = newW;
    viewH = newH;
    if (
      !force &&
      isCoarsePointer &&
      sparkleWidth > 0 &&
      Math.abs(newW - sparkleWidth) < 2 &&
      (physicalTouchActive || scrollDirty || performance.now() - lastScrollEventAt < 250)
    ) {
      pendingResize = true;
      return;
    }
    const dpr = isCoarsePointer ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    sparkleWidth = newW;
    sparkleHeight = newH;
    sparkleCanvas.width = Math.max(1, Math.floor(sparkleWidth * dpr));
    sparkleCanvas.height = Math.max(1, Math.floor(sparkleHeight * dpr));
    sparkleCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvasNeedsClear = false;
  }

  function spawnSparkle(x, y, vxBase, vyBase, hueVal, now, isStar) {
    if (!sparkleCtx) return;
    const slot = sparklePool[poolCursor];
    poolCursor = (poolCursor + 1) % maxSparkles;

    const angle = Math.random() * Math.PI * 2;
    const spread = 0.2 + Math.random() * 0.75;
    const normalizedHue = ((hueVal % 360) + 360) % 360;

    slot.active = true;
    slot.x = x + (Math.random() - 0.5) * 8;
    slot.y = y + (Math.random() - 0.5) * 8;
    slot.vx = vxBase * -0.14 + Math.cos(angle) * spread;
    slot.vy = vyBase * -0.14 + Math.sin(angle) * spread - 0.14;
    slot.size = isStar ? 3.0 + Math.random() * 3.4 : 2.1 + Math.random() * 2.8;
    slot.hueIdx = Math.floor(normalizedHue / 5) % HUE_BUCKETS;
    slot.rot = Math.random() * Math.PI;
    slot.vRot = (Math.random() - 0.5) * 0.08;
    slot.star = isStar && perfTier > 0.7;
    slot.born = now;
    slot.maxLife = isCoarsePointer ? 560 + Math.random() * 260 : 640 + Math.random() * 320;
  }

  function emitInterpolatedSparkles(fromX, fromY, toX, toY, vxBase, vyBase, now) {
    const dx = toX - fromX;
    const dy = toY - fromY;
    const dist = Math.hypot(dx, dy);
    if (dist < 1.5) return;

    const spacing = perfTier > 0.7 ? (isCoarsePointer ? 15 : 12) : 22;
    const maxSteps = isCoarsePointer ? 5 : 9;
    const steps = Math.min(maxSteps, Math.max(1, Math.ceil(dist / spacing)));

    for (let s = 1; s <= steps; s++) {
      const ratio = s / steps;
      const sx = fromX + dx * ratio;
      const sy = fromY + dy * ratio;
      sparkleHue = (sparkleHue + 6.5) % 360;
      spawnSparkle(sx, sy, vxBase, vyBase, sparkleHue, now, (s & 1) === 0);
    }
  }

  function renderSparkles(now, dtScale) {
    if (!sparkleCtx) return;
    let hasActive = false;
    for (let i = 0; i < maxSparkles; i++) {
      if (sparklePool[i].active) {
        hasActive = true;
        break;
      }
    }
    if (!hasActive && !canvasNeedsClear) return;

    sparkleCtx.clearRect(0, 0, sparkleWidth, sparkleHeight);
    let anyRemaining = false;

    const decay = Math.pow(0.985, dtScale);
    for (let i = 0; i < maxSparkles; i++) {
      const sp = sparklePool[i];
      if (!sp.active) continue;

      const age = now - sp.born;
      if (age >= sp.maxLife) {
        sp.active = false;
        continue;
      }
      anyRemaining = true;

      const life = 1 - age / sp.maxLife;
      sp.x += sp.vx * dtScale;
      sp.y += sp.vy * dtScale;
      sp.vx *= decay;
      sp.vy *= decay;
      sp.rot += sp.vRot * dtScale;

      const twinkle = 0.68 + 0.32 * Math.sin(now * 0.018 + sp.born);
      const alpha = life * life * twinkle;
      const radius = sp.size * (0.45 + 0.55 * life);

      if (!isCoarsePointer || perfTier > 0.7) {
        // Fast glow halo without ctx.save/restore or string formatting
        sparkleCtx.globalAlpha = alpha * 0.24;
        sparkleCtx.fillStyle = haloColors[sp.hueIdx];
        sparkleCtx.beginPath();
        sparkleCtx.arc(sp.x, sp.y, radius * 2.0, 0, Math.PI * 2);
        sparkleCtx.fill();
      }

      if (sp.star) {
        const outer = radius * 1.45;
        const inner = outer * 0.28;
        const c0 = Math.cos(sp.rot);
        const s0 = Math.sin(sp.rot);
        const c1 = Math.cos(sp.rot + Math.PI * 0.25);
        const s1 = Math.sin(sp.rot + Math.PI * 0.25);

        sparkleCtx.globalAlpha = alpha * 0.94;
        sparkleCtx.fillStyle = starColors[sp.hueIdx];
        sparkleCtx.beginPath();
        sparkleCtx.moveTo(sp.x + c0 * outer, sp.y + s0 * outer);
        sparkleCtx.lineTo(sp.x + c1 * inner, sp.y + s1 * inner);
        sparkleCtx.lineTo(sp.x - s0 * outer, sp.y + c0 * outer);
        sparkleCtx.lineTo(sp.x - s1 * inner, sp.y + c1 * inner);
        sparkleCtx.lineTo(sp.x - c0 * outer, sp.y - s0 * outer);
        sparkleCtx.lineTo(sp.x - c1 * inner, sp.y - s1 * inner);
        sparkleCtx.lineTo(sp.x + s0 * outer, sp.y - c0 * outer);
        sparkleCtx.lineTo(sp.x + s1 * inner, sp.y - c1 * inner);
        sparkleCtx.closePath();
        sparkleCtx.fill();
      } else {
        sparkleCtx.globalAlpha = alpha * 0.9;
        sparkleCtx.fillStyle = coreColors[sp.hueIdx];
        sparkleCtx.beginPath();
        sparkleCtx.arc(sp.x, sp.y, radius, 0, Math.PI * 2);
        sparkleCtx.fill();
      }
    }
    sparkleCtx.globalAlpha = 1;
    canvasNeedsClear = anyRemaining;
  }

  if (stage._phyloInit) return;
  stage._phyloInit = true;

  // Promote Phylo onto body fixed flight stage while reserving perch space in hero
  let lastScrollX = window.scrollX || window.pageXOffset || 0;
  let lastScrollY = window.scrollY || window.pageYOffset || 0;
  let physicalTouchActive = false;
  let touchScrollPending = false;
  let scrollDirty = false;
  let lastScrollEventAt = 0;

  const perchRectInit = (perch || stage).getBoundingClientRect();
  let stageW = perchRectInit.width > 0 ? perchRectInit.width : 164;
  let stageH = perchRectInit.height > 0 ? perchRectInit.height : 172;
  let perchDocLeft = (perchRectInit.width > 0 ? perchRectInit.left : Math.max(20, viewW - stageW - 36)) + lastScrollX;
  let perchDocTop = (perchRectInit.width > 0 ? perchRectInit.top : 110) + lastScrollY;
  let posX = perchDocLeft - lastScrollX;
  let posY = perchDocTop - lastScrollY;

  if (stage.parentElement !== document.body) {
    stage.classList.add("is-flying");
    document.body.appendChild(stage);
  }
  resizeSparkleCanvas(true);

  let vx = 0;
  let vy = 0;
  let curBankRot = 0;
  let curFlightScale = 1;
  let wingPhase = 0;
  let lastTickNow = performance.now();
  let followUntil = 0;
  let flightTargetX = posX;
  let flightTargetY = posY;
  let idleAnchorX = posX;
  let idleAnchorY = posY;
  let lastInputStamp = 0;
  let lastInputX = posX + stageW * 0.5;
  let lastInputY = posY + stageH * 0.5;
  let wingAccumMs = 0;
  let exprAccumMs = 0;
  let isFollowingInput = false;
  let isTouchFlight = false;
  let activeTouchId = null;
  let tapStartAt = 0;
  let tapStartX = 0;
  let tapStartY = 0;
  let tapMaxDist = 0;
  let scrollBuoyX = 0;
  let scrollBuoyY = 0;
  let prevEmitWorldX = posX + stageW * 0.5;
  let prevEmitWorldY = posY + stageH * 0.52;

  function setAttrCached(el, key, value) {
    if (!el || el._lastAttrVal === value) return;
    el._lastAttrVal = value;
    el.setAttribute(key, value);
  }

  function updateStageSize() {
    viewW = window.innerWidth || viewW;
    viewH = window.innerHeight || viewH;
    const sx = window.scrollX || window.pageXOffset || 0;
    const sy = window.scrollY || window.pageYOffset || 0;
    const refRect = perch ? perch.getBoundingClientRect() : null;
    if (refRect && refRect.width > 0) {
      stageW = refRect.width;
      stageH = refRect.height > 0 ? refRect.height : refRect.width * (236 / 232);
      perchDocLeft = refRect.left + sx;
      perchDocTop = refRect.top + sy;
    } else {
      stageW = window.innerWidth >= 960 ? 174 : window.innerWidth >= 640 ? 152 : Math.min(166, Math.max(132, window.innerWidth * 0.39));
      stageH = stageW * (236 / 232);
    }
    stage.style.width = `${stageW.toFixed(1)}px`;
  }
  updateStageSize();

  const gazePoints = [
    { x: -4.9, y: 0.2 },   // crisp left
    { x: 4.9, y: 0.1 },    // crisp right
    { x: -3.8, y: -2.5 },  // curious up-left
    { x: 4.1, y: -2.1 },   // curious up-right
    { x: 0.2, y: -3.4 },   // peek up
    { x: -3.2, y: 2.3 },   // check down-left
    { x: 3.6, y: 2.4 },    // check down-right
    { x: 0, y: 0 }         // center lock
  ];

  // Unpredictable varied behaviors so the companion never looks frozen or repetitive
  const activities = [
    {
      name: "curious-scan",
      headTilt: 3.0,
      bodyTilt: 1.2,
      hopAmp: 2.0,
      armL: 3,
      armR: -3,
      browLY: -0.7,
      browRY: 0.9,
      browLRot: -2,
      browRRot: 3,
      eyeYL: 1.0,
      eyeYR: 1.0,
      pupilScale: 1.02,
      mouthSX: 1.0,
      mouthSY: 1.0,
      mouthRot: 0,
      wave: "none"
    },
    {
      name: "cheeky-wave",
      headTilt: -7.5,
      bodyTilt: -2.8,
      hopAmp: 3.6,
      armL: -7,
      armR: -38,
      browLY: -2.6,
      browRY: -3.1,
      browLRot: -7,
      browRRot: 8,
      eyeYL: 1.08,
      eyeYR: 1.08,
      pupilScale: 1.08,
      mouthSX: 1.12,
      mouthSY: 1.16,
      mouthRot: -4,
      wave: "right"
    },
    {
      name: "skeptical-sideeye",
      headTilt: 7.8,
      bodyTilt: 2.5,
      hopAmp: 1.2,
      armL: 8,
      armR: -10,
      browLY: -2.9,
      browRY: 2.4,
      browLRot: -8,
      browRRot: -9,
      eyeYL: 1.06,
      eyeYR: 0.62,
      pupilScale: 0.92,
      mouthSX: 0.94,
      mouthSY: 0.88,
      mouthRot: 7,
      wave: "none"
    },
    {
      name: "mysterious-ponder",
      headTilt: -8.2,
      bodyTilt: -2.2,
      hopAmp: 1.4,
      armL: 10,
      armR: -44,
      browLY: 1.5,
      browRY: -2.5,
      browLRot: 6,
      browRRot: -7,
      eyeYL: 0.78,
      eyeYR: 0.78,
      pupilScale: 0.95,
      mouthSX: 0.88,
      mouthSY: 0.85,
      mouthRot: -6,
      wave: "ponder"
    },
    {
      name: "hyper-hop",
      headTilt: -3.8,
      bodyTilt: 1.8,
      hopAmp: 5.8,
      armL: -20,
      armR: 20,
      browLY: -3.0,
      browRY: -2.7,
      browLRot: -6,
      browRRot: 6,
      eyeYL: 1.1,
      eyeYR: 1.1,
      pupilScale: 1.1,
      mouthSX: 1.14,
      mouthSY: 1.2,
      mouthRot: -2,
      wave: "both"
    },
    {
      name: "hood-peek",
      headTilt: 5.4,
      bodyTilt: 3.0,
      hopAmp: 1.0,
      armL: 16,
      armR: -16,
      browLY: 2.3,
      browRY: 2.3,
      browLRot: 8,
      browRRot: -8,
      eyeYL: 0.66,
      eyeYR: 0.66,
      pupilScale: 0.9,
      mouthSX: 0.98,
      mouthSY: 0.84,
      mouthRot: 3,
      wave: "none"
    },
    {
      name: "shocked-perk",
      headTilt: -2.4,
      bodyTilt: 0.6,
      hopAmp: 4.2,
      armL: -24,
      armR: 24,
      browLY: -4.0,
      browRY: -4.0,
      browLRot: -10,
      browRRot: 10,
      eyeYL: 1.16,
      eyeYR: 1.16,
      pupilScale: 1.16,
      mouthSX: 0.64,
      mouthSY: 1.44,
      mouthRot: 0,
      wave: "none"
    },
    {
      name: "shoulder-shrug",
      headTilt: 9.6,
      bodyTilt: -3.2,
      hopAmp: 2.4,
      armL: -26,
      armR: 26,
      browLY: -2.2,
      browRY: 1.6,
      browLRot: -8,
      browRRot: 7,
      eyeYL: 0.94,
      eyeYR: 0.98,
      pupilScale: 1.0,
      mouthSX: 0.92,
      mouthSY: 0.95,
      mouthRot: 8,
      wave: "shrug"
    },
    {
      name: "playful-wiggle",
      headTilt: -6.2,
      bodyTilt: 2.8,
      hopAmp: 3.2,
      armL: -18,
      armR: 18,
      browLY: -1.8,
      browRY: -1.8,
      browLRot: 5,
      browRRot: -5,
      eyeYL: 1.04,
      eyeYR: 1.04,
      pupilScale: 1.06,
      mouthSX: 1.12,
      mouthSY: 1.08,
      mouthRot: -5,
      wave: "wiggle"
    },
    {
      name: "stealth-scan",
      headTilt: -9.4,
      bodyTilt: -3.0,
      hopAmp: 1.5,
      armL: 12,
      armR: -8,
      browLY: 1.0,
      browRY: -2.4,
      browLRot: 5,
      browRRot: -10,
      eyeYL: 0.84,
      eyeYR: 0.84,
      pupilScale: 0.94,
      mouthSX: 1.05,
      mouthSY: 0.92,
      mouthRot: 4,
      wave: "none"
    }
  ];

  let currentActivity = activities[0];
  let recentHistory = [0];

  let targetEyeX = 0;
  let targetEyeY = 0;
  let curEyeX = 0;
  let curEyeY = 0;

  let curHeadRot = 0;
  let curBodyRot = 0;
  let curHopAmp = 2.0;
  let curArmL = 0;
  let curArmR = 0;
  let curBrowLY = 0;
  let curBrowRY = 0;
  let curBrowLRot = 0;
  let curBrowRRot = 0;
  let curEyeScaleYL = 1;
  let curEyeScaleYR = 1;
  let curPupilScale = 1;
  let curMouthSX = 1;
  let curMouthSY = 1;
  let curMouthRot = 0;
  let curFloatBurst = 0;

  let gazeIndex = 0;
  let isVisible = true;
  let pointerPeekUntil = 0;
  let hopBoostUntil = 0;
  let rafId = 0;
  let gazeTimerId = 0;
  let blinkTimerId = 0;
  let activityTimerId = 0;

  function triggerActivityByName(name) {
    const idx = activities.findIndex((item) => item.name === name);
    if (idx === -1) return;
    recentHistory = [recentHistory[recentHistory.length - 1] ?? 0, idx];
    currentActivity = activities[idx];
    hopBoostUntil = performance.now() + 950;
  }

  function scheduleNextActivity() {
    window.clearTimeout(activityTimerId);
    const delay = 1450 + Math.random() * 2350;
    activityTimerId = window.setTimeout(() => {
      if (isVisible) {
        const candidates = activities
          .map((_, idx) => idx)
          .filter((idx) => !recentHistory.includes(idx));
        const pool = candidates.length > 0 ? candidates : [0, 1, 2];
        const nextIdx = pool[Math.floor(Math.random() * pool.length)];
        recentHistory = [recentHistory[recentHistory.length - 1] ?? 0, nextIdx];
        currentActivity = activities[nextIdx];
        if (
          currentActivity.name === "hyper-hop" ||
          currentActivity.name === "shocked-perk" ||
          Math.random() < 0.25
        ) {
          hopBoostUntil = performance.now() + 900;
        }
      }
      scheduleNextActivity();
    }, delay);
  }

  function scheduleNextGaze() {
    window.clearTimeout(gazeTimerId);
    const delay = 620 + Math.random() * 1380;
    gazeTimerId = window.setTimeout(() => {
      if (isVisible && performance.now() > pointerPeekUntil) {
        gazeIndex = (gazeIndex + 1 + Math.floor(Math.random() * 4)) % gazePoints.length;
        targetEyeX = gazePoints[gazeIndex].x + (Math.random() - 0.5) * 0.9;
        targetEyeY = gazePoints[gazeIndex].y + (Math.random() - 0.5) * 0.7;
      }
      scheduleNextGaze();
    }, delay);
  }

  function triggerBlink(allowDouble = true) {
    if (!isVisible) return;
    const isWink = allowDouble && Math.random() < 0.2;
    const className = isWink ? "is-winking" : "is-blinking";
    const holdMs = isWink ? 210 : 90 + Math.random() * 50;

    stage.classList.add(className);
    window.setTimeout(() => {
      stage.classList.remove(className);
      if (allowDouble && !isWink && Math.random() < 0.3) {
        window.setTimeout(() => triggerBlink(false), 135);
      }
    }, holdMs);
  }

  function scheduleNextBlink() {
    window.clearTimeout(blinkTimerId);
    const delay = 1200 + Math.random() * 2650;
    blinkTimerId = window.setTimeout(() => {
      triggerBlink(true);
      scheduleNextBlink();
    }, delay);
  }

  function tick(now) {
    if (!isVisible) {
      rafId = 0;
      return;
    }

    const rawDt = now - lastTickNow;
    const dt = Math.min(40, Math.max(4, rawDt > 0 ? rawDt : 16.67));
    lastTickNow = now;
    const dtScale = dt / 16.67;
    wingAccumMs += dt;
    exprAccumMs += dt;

    // Adaptive FPS budget: simplify sparkle shapes & SVG frequency if mobile frame time > 20ms
    avgFrameDt = avgFrameDt * 0.9 + dt * 0.1;
    perfTier = avgFrameDt > 20 ? 0.55 : 1;

    // Consume scroll state strictly inside rAF (separated from passive scroll event listeners)
    if (scrollDirty) {
      scrollDirty = false;
      const curX = window.scrollX || window.pageXOffset || 0;
      const curY = window.scrollY || window.pageYOffset || 0;
      const dx = curX - lastScrollX;
      const dy = curY - lastScrollY;
      lastScrollX = curX;
      lastScrollY = curY;

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        for (let i = 0; i < maxSparkles; i++) {
          if (sparklePool[i].active) {
            sparklePool[i].x -= dx;
            sparklePool[i].y -= dy;
          }
        }
        prevEmitWorldX -= dx;
        prevEmitWorldY -= dy;
        canvasNeedsClear = true;

        if (touchScrollPending || physicalTouchActive || isFollowingInput) {
          // Bounded scroll buoyancy keeps Phylo fluid and responsive without drifting off-screen
          followUntil = Math.max(followUntil, now + 950);
          isFollowingInput = true;
          isTouchFlight = true;
          scrollBuoyX = Math.max(-24, Math.min(24, scrollBuoyX - dx * 0.12));
          scrollBuoyY = Math.max(-34, Math.min(34, scrollBuoyY - dy * 0.14));
          flightTargetY = Math.max(68, Math.min(viewH - stageH - 18, flightTargetY));
          idleAnchorY = flightTargetY;
        }
        targetEyeY = Math.max(-3.2, Math.min(3.2, dy > 0 ? 2.6 : -2.6));
        pointerPeekUntil = now + 750;
      }
    }

    const buoyDecay = Math.exp(-dt * 0.008);
    scrollBuoyX *= buoyDecay;
    scrollBuoyY *= buoyDecay;

    if (pendingResize && !physicalTouchActive && now - lastScrollEventAt > 180) {
      pendingResize = false;
      resizeSparkleCanvas(true);
      updateStageSize();
    }

    // Pure O(1) math using cached document perch coords with continuous blend (zero sudden jump!)
    const perchViewLeft = perchDocLeft - lastScrollX;
    const perchViewTop = perchDocTop - lastScrollY;
    const dockBlend = Math.max(0, Math.min(1, (74 - perchViewTop) / 68));

    let destX = Math.max(8, Math.min(viewW - stageW - 8, flightTargetX + scrollBuoyX));
    let destY = Math.max(12, Math.min(viewH - stageH - 12, flightTargetY + scrollBuoyY));
    let returningHome = false;

    if (now > followUntil && !physicalTouchActive) {
      isFollowingInput = false;
      touchScrollPending = false;
      const hoverX = Math.sin(now * 0.0014) * 11 + Math.cos(now * 0.0023) * 4;
      const hoverY = Math.cos(now * 0.0019) * 8 + Math.sin(now * 0.0031) * 3.5;
      const homeX = perchViewLeft + hoverX * 0.45;
      const homeY = perchViewTop + hoverY * 0.55;
      const floatX = Math.max(8, Math.min(viewW - stageW - 8, idleAnchorX + hoverX));
      const floatY = Math.max(14, Math.min(viewH - stageH - 14, Math.max(70, idleAnchorY) + hoverY));
      destX = homeX * (1 - dockBlend) + floatX * dockBlend;
      destY = homeY * (1 - dockBlend) + floatY * dockBlend;
      returningHome = dockBlend < 0.45;
    }

    // Unified delta-time exponential flight smoothing (zero branch switch snap/jump)
    const prevX = posX;
    const prevY = posY;
    const rateLambda = (isFollowingInput || physicalTouchActive)
      ? (isTouchFlight ? 0.03 : 0.017)
      : (returningHome ? 0.0085 : 0.01);
    const alpha = 1 - Math.exp(-dt * rateLambda);
    posX += (destX - posX) * alpha;
    posY += (destY - posY) * alpha;
    vx = (posX - prevX) / dtScale;
    vy = (posY - prevY) / dtScale;

    const minX = 6;
    const maxX = Math.max(12, viewW - stageW * 0.92);
    const minY = 10;
    const maxY = Math.max(20, viewH - stageH * 0.92);
    posX = Math.max(minX, Math.min(maxX, posX));
    posY = Math.max(minY, Math.min(maxY, posY));

    const speed = Math.hypot(vx, vy);
    const targetBankRot = Math.max(-22, Math.min(22, vx * 1.45));
    const targetFlightScale = returningHome && speed < 0.9 ? 1.0 : 0.86;
    const bankLerp = 1 - Math.exp(-dt * 0.015);
    curBankRot += (targetBankRot - curBankRot) * bankLerp;
    curFlightScale += (targetFlightScale - curFlightScale) * (1 - Math.exp(-dt * 0.009));

    stage.style.transform = `translate3d(${posX.toFixed(1)}px, ${posY.toFixed(1)}px, 0) rotate(${curBankRot.toFixed(1)}deg) scale(${curFlightScale.toFixed(3)})`;

    // 2. Wing flapping synced with flight velocity (batched at ~30Hz on coarse mobile to cut SVG repaints)
    const flapSpeed = 0.011 + Math.min(0.024, speed * 0.002);
    wingPhase += dt * flapSpeed;
    const flapWave = Math.sin(wingPhase);
    const wingFold = 0.44 + 0.56 * (0.5 + 0.5 * flapWave);
    const wingSweep = flapWave * (11 + Math.min(11, speed * 0.85));

    const wingInterval = isCoarsePointer ? (perfTier < 0.7 ? 48 : 32) : 0;
    if (!isCoarsePointer || wingAccumMs >= wingInterval) {
      wingAccumMs = 0;
      setAttrCached(
        wingLeft,
        "transform",
        `translate(62 128) rotate(${(-wingSweep).toFixed(1)}) scale(${wingFold.toFixed(2)}, 1) translate(-62 -128)`
      );
      setAttrCached(
        wingRight,
        "transform",
        `translate(118 128) rotate(${wingSweep.toFixed(1)}) scale(${wingFold.toFixed(2)}, 1) translate(-118 -128)`
      );
    }

    // 3. Gap-free interpolated multicolor sparkle wake
    sparkleHue = (sparkleHue + dt * 0.14 + speed * 0.85) % 360;
    const cxWorld = posX + stageW * 0.5;
    const cyWorld = posY + stageH * 0.52;
    const moveStep = Math.hypot(cxWorld - prevEmitWorldX, cyWorld - prevEmitWorldY);
    if (moveStep >= 4.5) {
      emitInterpolatedSparkles(prevEmitWorldX, prevEmitWorldY, cxWorld, cyWorld, vx, vy, now);
      prevEmitWorldX = cxWorld;
      prevEmitWorldY = cyWorld;
    } else if (now - lastIdleSparkleAt >= (isCoarsePointer ? 240 : 160)) {
      lastIdleSparkleAt = now;
      const side = Math.random() < 0.5 ? -1 : 1;
      spawnSparkle(
        cxWorld + side * stageW * 0.28 * wingFold,
        cyWorld + (Math.random() - 0.3) * 16,
        vx,
        vy - 0.55,
        sparkleHue,
        now,
        Math.random() < 0.45
      );
      prevEmitWorldX = cxWorld;
      prevEmitWorldY = cyWorld;
    }
    renderSparkles(now, dtScale);

    // 4. Expressive eyes & personality (delta-time lerped; batched at ~28Hz on mobile to save SVG repaints)
    if (speed > 1.8 && now > pointerPeekUntil - 200) {
      targetEyeX = Math.max(-4.5, Math.min(4.5, vx * 0.6));
      targetEyeY = Math.max(-3.2, Math.min(3.2, vy * 0.5));
    }

    const eyeLerp = 1 - Math.exp(-dt * 0.015);
    curEyeX += (targetEyeX - curEyeX) * eyeLerp;
    curEyeY += (targetEyeY - curEyeY) * eyeLerp;

    const act = currentActivity;
    const organicSway =
      Math.sin(now * 0.00167) * 2.1 +
      Math.sin(now * 0.00293) * 1.15 +
      Math.cos(now * 0.00089) * 0.9;
    const bounceWave = Math.sin(now * 0.0034) + 0.35 * Math.sin(now * 0.0053);

    curHopAmp += (act.hopAmp - curHopAmp) * Math.min(1, 0.07 * dtScale);
    const hopOffset =
      now < hopBoostUntil ? -Math.abs(Math.sin(now * 0.0115)) * 7.2 : bounceWave * curHopAmp;
    curFloatBurst += (hopOffset - curFloatBurst) * Math.min(1, 0.13 * dtScale);

    const wiggleLean = act.wave === "wiggle" ? Math.sin(now * 0.015) * 6.5 : 0;
    const targetHeadRot = curEyeX * 0.95 + organicSway + act.headTilt + wiggleLean;
    const targetBodyRot = curEyeX * 0.28 - organicSway * 0.42 + act.bodyTilt - wiggleLean * 0.5;
    const jointLerp = 1 - Math.exp(-dt * 0.008);
    curHeadRot += (targetHeadRot - curHeadRot) * jointLerp;
    curBodyRot += (targetBodyRot - curBodyRot) * jointLerp;

    let armLWave = Math.sin(now * 0.0027) * 3.5;
    let armRWave = Math.cos(now * 0.0029) * 3.5;
    if (act.wave === "right") {
      armRWave = Math.sin(now * 0.017) * 22;
    } else if (act.wave === "both" || act.wave === "wiggle") {
      armLWave = Math.sin(now * 0.014) * 14;
      armRWave = -armLWave;
    } else if (act.wave === "ponder") {
      armRWave = Math.sin(now * 0.005) * 5;
    } else if (act.wave === "shrug") {
      armLWave = Math.sin(now * 0.008) * 6;
      armRWave = -armLWave;
    }

    const exprLerp = 1 - Math.exp(-dt * 0.01);
    curArmL += (act.armL + armLWave - curArmL) * exprLerp;
    curArmR += (act.armR + armRWave - curArmR) * exprLerp;
    curBrowLY += (act.browLY - curBrowLY) * exprLerp;
    curBrowRY += (act.browRY - curBrowRY) * exprLerp;
    curBrowLRot += (act.browLRot - curBrowLRot) * exprLerp;
    curBrowRRot += (act.browRRot - curBrowRRot) * exprLerp;
    curEyeScaleYL += (act.eyeYL - curEyeScaleYL) * exprLerp;
    curEyeScaleYR += (act.eyeYR - curEyeScaleYR) * exprLerp;
    curPupilScale += (act.pupilScale - curPupilScale) * exprLerp;
    curMouthSX += (act.mouthSX - curMouthSX) * exprLerp;
    curMouthSY += (act.mouthSY - curMouthSY) * exprLerp;
    curMouthRot += (act.mouthRot - curMouthRot) * exprLerp;

    const headOffsetX = curEyeX * 0.48;
    const headOffsetY = curEyeY * 0.38 + curFloatBurst * 0.65;

    const exprInterval = isCoarsePointer ? (perfTier < 0.7 ? 64 : 46) : 16;
    if (exprAccumMs >= exprInterval) {
      exprAccumMs = 0;

      setAttrCached(
        pupilLeft,
        "transform",
        `translate(${curEyeX.toFixed(1)}, ${curEyeY.toFixed(1)}) translate(72 84) scale(${curPupilScale.toFixed(2)}) translate(-72 -84)`
      );
      setAttrCached(
        pupilRight,
        "transform",
        `translate(${curEyeX.toFixed(1)}, ${curEyeY.toFixed(1)}) translate(108 84) scale(${curPupilScale.toFixed(2)}) translate(-108 -84)`
      );
      setAttrCached(
        head,
        "transform",
        `translate(${headOffsetX.toFixed(1)}, ${headOffsetY.toFixed(1)}) rotate(${curHeadRot.toFixed(1)} 90 112)`
      );
      setAttrCached(floatGroup, "transform", `translate(0, ${(curFloatBurst * 0.45).toFixed(1)})`);
      setAttrCached(
        eyeLeft,
        "transform",
        `translate(72 84) scale(1, ${curEyeScaleYL.toFixed(2)}) translate(-72 -84)`
      );
      setAttrCached(
        eyeRight,
        "transform",
        `translate(108 84) scale(1, ${curEyeScaleYR.toFixed(2)}) translate(-108 -84)`
      );
      setAttrCached(
        body,
        "transform",
        `translate(${(curEyeX * 0.18).toFixed(1)}, ${(curFloatBurst * 0.25).toFixed(1)}) rotate(${curBodyRot.toFixed(1)} 90 168)`
      );
      setAttrCached(armLeft, "transform", `rotate(${curArmL.toFixed(1)} 51 126)`);
      setAttrCached(armRight, "transform", `rotate(${curArmR.toFixed(1)} 129 126)`);
      setAttrCached(
        browLeft,
        "transform",
        `translate(0, ${(curBrowLY + curEyeY * 0.22).toFixed(1)}) rotate(${curBrowLRot.toFixed(1)} 70 69)`
      );
      setAttrCached(
        browRight,
        "transform",
        `translate(0, ${(curBrowRY + curEyeY * 0.22).toFixed(1)}) rotate(${curBrowRRot.toFixed(1)} 110 69)`
      );
      setAttrCached(brows, "transform", `translate(${(curEyeX * 0.16).toFixed(1)}, 0)`);

      const smirkShift = (curEyeX * 0.16).toFixed(1);
      const smirkLift = (Math.cos(now * 0.0024) * 0.7).toFixed(1);
      setAttrCached(
        mouth,
        "transform",
        `translate(${smirkShift}, ${smirkLift}) translate(90 101) rotate(${curMouthRot.toFixed(1)}) scale(${curMouthSX.toFixed(2)}, ${curMouthSY.toFixed(2)}) translate(-90 -101)`
      );

      const isCuteMood =
        act.name === "cheeky-wave" ||
        act.name === "hyper-hop" ||
        act.name === "playful-wiggle" ||
        act.name === "shocked-perk";
      setAttrCached(blush, "opacity", isCuteMood ? "1" : "0.62");
    }

    rafId = window.requestAnimationFrame(tick);
  }

  let lastPointerPos = null;

  function trackPointerCoordinates(clientX, clientY, fromTouch = false) {
    if (!isVisible) return;
    const now = performance.now();

    // Deduplicate touchstart+pointerdown / touchmove+pointermove firing for same sample
    if (
      now - lastInputStamp < 6 &&
      Math.abs(clientX - lastInputX) < 1 &&
      Math.abs(clientY - lastInputY) < 1
    ) {
      return;
    }
    lastInputStamp = now;
    lastInputX = clientX;
    lastInputY = clientY;

    isTouchFlight = fromTouch;
    if (fromTouch) {
      // Smooth C1-continuous horizontal targeting across the whole screen (zero threshold teleport)
      const normX = Math.max(0, Math.min(1, clientX / Math.max(1, viewW)));
      const smoothCenterX = clientX - stageW * 0.5 + (0.5 - normX) * (stageW * 0.22);
      flightTargetX = Math.max(8, Math.min(viewW - stageW - 8, smoothCenterX));
      flightTargetY = Math.max(12, Math.min(viewH - stageH - 12, clientY - stageH * 0.82));
    } else {
      const offsetRatioX = clientX < viewW * 0.65 ? 0.18 : -1.05;
      flightTargetX = Math.max(6, Math.min(viewW - stageW * 0.9, clientX + stageW * offsetRatioX));
      flightTargetY = Math.max(8, Math.min(viewH - stageH * 0.9, clientY + stageH * -0.58));
    }
    idleAnchorX = flightTargetX;
    idleAnchorY = flightTargetY;
    followUntil = now + (fromTouch ? 2200 : 3800);
    isFollowingInput = true;

    const cx = posX + stageW * 0.5;
    const cy = posY + stageH * 0.38;
    const nx = Math.max(-1, Math.min(1, (clientX - cx) / 280));
    const ny = Math.max(-1, Math.min(1, (clientY - cy) / 230));
    targetEyeX = nx * 4.5;
    targetEyeY = ny * 3.2;
    pointerPeekUntil = now + 1450;

    if (lastPointerPos) {
      const moveDist = Math.hypot(clientX - lastPointerPos.x, clientY - lastPointerPos.y);
      const nearPhylo = Math.hypot(clientX - cx, clientY - cy) < 220;
      if (moveDist > 42 && nearPhylo && now > hopBoostUntil) {
        hopBoostUntil = now + 550;
      }
    }
    lastPointerPos = { x: clientX, y: clientY };
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!isVisible) return;
      scrollDirty = true;
      lastScrollEventAt = performance.now();
      if (physicalTouchActive || touchScrollPending) {
        isFollowingInput = true;
        followUntil = Math.max(followUntil, lastScrollEventAt + 1000);
      }
    },
    { passive: true }
  );

  document.addEventListener(
    "pointermove",
    (event) => {
      const isTouch = event.pointerType === "touch";
      if (isTouch) {
        physicalTouchActive = true;
        touchScrollPending = false;
        tapMaxDist = Math.max(tapMaxDist, Math.hypot(event.clientX - tapStartX, event.clientY - tapStartY));
      }
      if (isTouch && typeof event.getCoalescedEvents === "function") {
        const coalesced = event.getCoalescedEvents();
        if (coalesced && coalesced.length > 0) {
          const latest = coalesced[coalesced.length - 1];
          trackPointerCoordinates(latest.clientX, latest.clientY, true);
          return;
        }
      }
      trackPointerCoordinates(event.clientX, event.clientY, isTouch);
    },
    { passive: true, capture: true }
  );

  document.addEventListener(
    "pointerdown",
    (event) => {
      const isTouch = event.pointerType === "touch";
      const now = performance.now();
      if (isTouch) {
        physicalTouchActive = true;
        touchScrollPending = false;
        tapStartAt = now;
        tapStartX = event.clientX;
        tapStartY = event.clientY;
        tapMaxDist = 0;
        hopBoostUntil = Math.max(hopBoostUntil, now + 380);
      }
      trackPointerCoordinates(event.clientX, event.clientY, isTouch);
      if (!isVisible) return;

      // Hit-test using tracked flight bounds (zero forced DOM reflow!)
      if (
        event.clientX >= posX &&
        event.clientX <= posX + stageW &&
        event.clientY >= posY &&
        event.clientY <= posY + stageH
      ) {
        const reactions = ["cheeky-wave", "shocked-perk", "hyper-hop", "playful-wiggle"];
        triggerActivityByName(reactions[Math.floor(Math.random() * reactions.length)]);
        triggerBlink(true);
        for (let i = 0; i < 4; i++) {
          spawnSparkle(event.clientX, event.clientY, (Math.random() - 0.5) * 6, -2, sparkleHue + i * 42, now, true);
        }
      }
    },
    { passive: true, capture: true }
  );

  const handlePhyloPointerEnd = (event) => {
    if (event.pointerType !== "touch") return;
    const now = performance.now();
    if (event.type === "pointerup") {
      physicalTouchActive = false;
      touchScrollPending = false;
      const isTap = tapMaxDist < 16 && now - tapStartAt < 340;
      followUntil = Math.max(followUntil, now + (isTap ? 1750 : 950));
      if (isTap && isVisible) {
        hopBoostUntil = Math.max(hopBoostUntil, now + 440);
        for (let i = 0; i < 3; i++) {
          spawnSparkle(event.clientX, event.clientY, (Math.random() - 0.5) * 5, -1.6, sparkleHue + i * 55, now, i === 0);
        }
      }
    } else if (event.type === "pointercancel") {
      physicalTouchActive = false;
      touchScrollPending = true;
      followUntil = Math.max(followUntil, now + 1100);
    }
  };

  document.addEventListener("pointerup", handlePhyloPointerEnd, { passive: true, capture: true });
  document.addEventListener("pointercancel", handlePhyloPointerEnd, { passive: true, capture: true });

  document.addEventListener(
    "touchstart",
    (event) => {
      const touch = event.changedTouches?.[0] || event.touches?.[0];
      if (!touch) return;
      const now = performance.now();
      activeTouchId = touch.identifier;
      physicalTouchActive = true;
      touchScrollPending = false;
      if (now - tapStartAt > 30) {
        tapStartAt = now;
        tapStartX = touch.clientX;
        tapStartY = touch.clientY;
        tapMaxDist = 0;
        hopBoostUntil = Math.max(hopBoostUntil, now + 380);
      }
      trackPointerCoordinates(touch.clientX, touch.clientY, true);
    },
    { passive: true, capture: true }
  );

  document.addEventListener(
    "touchmove",
    (event) => {
      if (!event.touches || event.touches.length === 0) return;
      let touch = null;
      for (let i = 0; i < event.touches.length; i++) {
        if (event.touches[i].identifier === activeTouchId) {
          touch = event.touches[i];
          break;
        }
      }
      if (!touch) {
        touch = event.touches[0];
        activeTouchId = touch.identifier;
      }
      physicalTouchActive = true;
      touchScrollPending = false;
      tapMaxDist = Math.max(tapMaxDist, Math.hypot(touch.clientX - tapStartX, touch.clientY - tapStartY));
      trackPointerCoordinates(touch.clientX, touch.clientY, true);
    },
    { passive: true, capture: true }
  );

  const endPhyloTouch = (event) => {
    if (event.touches && event.touches.length > 0) {
      activeTouchId = event.touches[0].identifier;
      physicalTouchActive = true;
      touchScrollPending = false;
      trackPointerCoordinates(event.touches[0].clientX, event.touches[0].clientY, true);
      return;
    }
    const now = performance.now();
    activeTouchId = null;
    physicalTouchActive = false;
    touchScrollPending = false;
    const isTap = tapMaxDist < 16 && now - tapStartAt < 340;
    followUntil = Math.max(followUntil, now + (isTap ? 1750 : 950));
  };

  document.addEventListener("touchend", endPhyloTouch, { passive: true, capture: true });
  document.addEventListener("touchcancel", () => {
    physicalTouchActive = false;
    touchScrollPending = true;
    followUntil = Math.max(followUntil, performance.now() + 1100);
  }, { passive: true, capture: true });

  const handleViewportResize = () => {
    resizeSparkleCanvas(false);
    if (!pendingResize) {
      updateStageSize();
    }
  };

  window.addEventListener("resize", handleViewportResize, { passive: true });
  window.addEventListener("orientationchange", handleViewportResize, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", handleViewportResize, { passive: true });
  }

  document.addEventListener("visibilitychange", () => {
    isVisible = !document.hidden;
    if (isVisible) {
      lastTickNow = performance.now();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    } else if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });

  window.addEventListener("pagehide", () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    window.clearTimeout(gazeTimerId);
    window.clearTimeout(blinkTimerId);
    window.clearTimeout(activityTimerId);
  });

  scheduleNextActivity();
  scheduleNextGaze();
  scheduleNextBlink();
  if (!rafId) {
    rafId = window.requestAnimationFrame(tick);
  }
}

/* --------------------------------------------------------------------------
   10. Utility: HTML Escaping
   -------------------------------------------------------------------------- */
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
