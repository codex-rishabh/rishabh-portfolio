"use strict";

/**
 * Rishabh Kumar — Portfolio Interactions & Dynamic Features
 */
document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initTypingEffect();
  initNavigation();
  initScrollReveal();
  initProjectPlaceholders();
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
  const buttons = document.querySelectorAll(".project-placeholder-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const projectName = btn.dataset.project || "Selected Project";
      const linkType = btn.dataset.linkType || "Project Link";

      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "btn btn-primary btn-sm";
      closeBtn.textContent = "Got It";

      const githubBtn = document.createElement("a");
      githubBtn.href = "https://github.com/codex-rishabh";
      githubBtn.target = "_blank";
      githubBtn.rel = "noopener noreferrer";
      githubBtn.className = "btn btn-outline btn-sm";
      githubBtn.textContent = "Visit GitHub Profile";

      const closeModal = openModal({
        title: `${linkType} — Placeholder`,
        bodyHtml: `
          <p>
            The <strong>${escapeHtml(linkType)}</strong> URL for
            <strong>${escapeHtml(projectName)}</strong> is currently a placeholder so no unverified or broken links are published.
          </p>
          <p>
            Once you have the exact URL, replace the placeholder button in <code>index.html</code> inside the
            <code>#projects</code> section with an <code>&lt;a href="..."&gt;</code> link.
          </p>
        `,
        footerNodes: [githubBtn, closeBtn]
      });

      closeBtn.addEventListener("click", () => closeModal?.());
    });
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
        avatarContainer.innerHTML = `<img src="${escapeHtml(profile.avatar_url)}" alt="${escapeHtml(username)} GitHub avatar" loading="lazy">`;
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
        templateParams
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
   8. Multicolor Neon Cursor & Mobile Touch Pointer Trail Animation
   -------------------------------------------------------------------------- */
function initPinkCursorTrail() {
  const canvas = document.getElementById("cursor-trail");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!canvas) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.style.display = "none";
    return;
  }

  const maxAgeMs = 420;
  const maxTouchAgeMs = 560;
  const particleMaxAgeMs = 500;
  const maxParticles = prefersReducedMotion ? 0 : 36;
  const points = [];
  const particles = [];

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
  let holdStrength = 0;
  let inputMode = "mouse";
  let activeTouchPointerId = null;
  let activeTouchId = null;
  let lastTouchAt = 0;
  let lastMouseAt = 0;
  let lastHoldParticleAt = 0;
  let lastFrameAt = performance.now();
  let lastScrollX = window.scrollX || window.pageXOffset || 0;
  let lastScrollY = window.scrollY || window.pageYOffset || 0;
  let rafId = 0;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const dpr = isCoarse
      ? Math.min(window.devicePixelRatio || 1, 1.5)
      : Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width > 0 ? rect.width : window.innerWidth;
    height = rect.height > 0 ? rect.height : window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnRipple(x, y, rippleHue, isTouch = false) {
    const ripple = document.createElement("span");
    const h = rippleHue.toFixed(1);
    ripple.className = "cursor-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    if (isTouch) {
      ripple.style.width = "20px";
      ripple.style.height = "20px";
      ripple.style.borderWidth = "3px";
    }
    ripple.style.borderColor = `hsla(${h}, 100%, ${isTouch ? "48%" : "52%"}, 0.96)`;
    ripple.style.boxShadow = `0 0 ${isTouch ? "24px" : "18px"} hsla(${h}, 100%, 48%, 0.84)`;
    document.body.appendChild(ripple);

    const cleanup = () => ripple.remove();
    ripple.addEventListener("animationend", cleanup, { once: true });
    window.setTimeout(cleanup, 420);
  }

  function spawnTouchParticles(x, y, baseHue, count, now) {
    if (maxParticles <= 0) return;
    for (let i = 0; i < count; i++) {
      if (particles.length >= maxParticles) {
        particles.shift();
      }
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.45 + Math.random() * 1.55;
      particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.16,
        radius: 2.6 + Math.random() * 3.6,
        hue: (baseHue + (Math.random() - 0.5) * 48 + 360) % 360,
        born: now
      });
    }
  }

  function pushTouchSample(x, y, now, breakBefore = false) {
    const dx = x - headX;
    const dy = y - headY;
    const dist = Math.hypot(dx, dy);

    targetX = x;
    targetY = y;

    if (breakBefore) {
      headX = x;
      headY = y;
      points.push({ x: headX, y: headY, t: now, hue, touch: true, breakBefore: true });
      if (points.length > 52) points.shift();
      return;
    }

    if (dist >= 1.5) {
      headX += dx * 0.72;
      headY += dy * 0.72;
      hue = (hue + Math.min(22, Math.max(4.6, dist * 0.48))) % 360;
      const last = points[points.length - 1];
      if (!last || last.breakBefore || Math.hypot(headX - last.x, headY - last.y) >= 2.2) {
        points.push({ x: headX, y: headY, t: now, hue, touch: true, breakBefore: false });
        if (points.length > 52) points.shift();
        if (dist >= 4) {
          spawnTouchParticles(headX, headY, hue, dist > 20 ? 2 : 1, now);
        }
      }
    }
  }

  function renderTrail(now) {
    const rect = canvas.getBoundingClientRect();
    const curW = rect.width > 0 ? rect.width : window.innerWidth;
    const curH = rect.height > 0 ? rect.height : window.innerHeight;
    if (Math.abs(curW - width) > 1 || Math.abs(curH - height) > 1) {
      resizeCanvas();
    }

    const dt = Math.min(48, Math.max(8, now - lastFrameAt));
    lastFrameAt = now;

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
    } else if (inputMode === "touch" && (isTouchActive || isScrollTracking)) {
      const dx = targetX - headX;
      const dy = targetY - headY;
      const dist = Math.hypot(dx, dy);

      if (dist >= 0.8) {
        headX += dx * 0.68;
        headY += dy * 0.68;
        hue = (hue + Math.min(20, Math.max(4.4, dist * 0.46))) % 360;
        const last = points[points.length - 1];
        if (!last || last.breakBefore || Math.hypot(headX - last.x, headY - last.y) >= 2.2) {
          points.push({ x: headX, y: headY, t: now, hue, touch: true, breakBefore: false });
          if (points.length > 52) points.shift();
          if (dist >= 5) {
            spawnTouchParticles(headX, headY, hue, 1, now);
          }
        }
      } else if (isTouchHeld) {
        // Subtle pulsing color-shifting glow while finger stays in one place
        hue = (hue + dt * 0.12) % 360;
        if (now - lastHoldParticleAt >= 90) {
          lastHoldParticleAt = now;
          spawnTouchParticles(headX, headY, hue, 1, now);
        }
      }

      if (isScrollTracking && !isTouchActive && now - lastTouchAt > 650) {
        isScrollTracking = false;
      }
    }

    if (inputMode === "touch" && (isTouchHeld || isTouchActive)) {
      holdStrength += (1 - holdStrength) * 0.22;
    } else {
      holdStrength *= 0.86;
      if (holdStrength < 0.02) holdStrength = 0;
    }

    while (points.length > 0 && now - points[0].t > (points[0].touch ? maxTouchAgeMs : maxAgeMs)) {
      points.shift();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      if (now - particles[i].born > particleMaxAgeMs) {
        particles.splice(i, 1);
      }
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
        const alpha = Math.pow(life, 1.2) * (0.3 + 0.7 * progress);
        const pointHue = p1.hue.toFixed(1);
        const innerHue = ((p1.hue + 28) % 360).toFixed(1);

        if (p1.touch) {
          const touchWidth = 5.0 + 9.6 * progress * life;

          ctx.beginPath();
          ctx.moveTo(prevMidX, prevMidY);
          ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
          ctx.strokeStyle = `hsla(${pointHue}, 100%, 40%, ${(alpha * 0.38).toFixed(3)})`;
          ctx.lineWidth = touchWidth * 1.9;
          ctx.stroke();

          ctx.strokeStyle = `hsla(${pointHue}, 100%, 44%, ${Math.min(0.98, alpha).toFixed(3)})`;
          ctx.lineWidth = touchWidth;
          ctx.stroke();

          ctx.strokeStyle = `hsla(${innerHue}, 100%, 54%, ${(alpha * 0.9).toFixed(3)})`;
          ctx.lineWidth = Math.max(2.2, touchWidth * 0.48);
          ctx.stroke();
        } else {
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

      const tip = points[points.length - 1];
      const tipAgeLimit = tip.touch ? maxTouchAgeMs : maxAgeMs;
      const tipLife = Math.max(0, 1 - (now - tip.t) / tipAgeLimit);
      if (tipLife > 0.05 && !(tip.touch && isTouchHeld)) {
        const tipHue = tip.hue.toFixed(1);
        const tipRadius = tip.touch ? 6.8 * tipLife + 2.0 : 4.2 * tipLife + 1.2;
        if (tip.touch) {
          ctx.beginPath();
          ctx.arc(tip.x, tip.y, tipRadius * 1.95, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${tipHue}, 100%, 42%, ${(0.32 * tipLife).toFixed(3)})`;
          ctx.fill();
        } else {
          ctx.shadowColor = `hsla(${tipHue}, 100%, 50%, 0.95)`;
          ctx.shadowBlur = 16;
        }
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, tipRadius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${tipHue}, 100%, ${tip.touch ? "50%" : "54%"}, ${(0.92 * tipLife).toFixed(3)})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // Immediate & pulsing multicolor glow under finger (pointerdown + stationary hold + smooth pointerup fade)
    if (holdStrength > 0.02 && headX > -50 && headY > -50) {
      const pulse = 0.5 + 0.5 * Math.sin(now * 0.0072);
      const hOuter = hue.toFixed(1);
      const hMid = ((hue + 28) % 360).toFixed(1);
      const hCore = ((hue + 54) % 360).toFixed(1);

      ctx.beginPath();
      ctx.arc(headX, headY, 18 + pulse * 11, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hOuter}, 100%, 40%, ${(0.28 * holdStrength).toFixed(3)})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(headX, headY, 10.5 + pulse * 5, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hMid}, 100%, 46%, ${(0.48 * holdStrength).toFixed(3)})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(headX, headY, 5.2 + pulse * 2.2, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hCore}, 100%, 54%, ${(0.95 * holdStrength).toFixed(3)})`;
      ctx.fill();
    }

    // Glowing touch particles
    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      const life = Math.max(0, 1 - (now - pt.born) / particleMaxAgeMs);
      pt.x += pt.vx;
      pt.y += pt.vy;

      const pHue = pt.hue.toFixed(1);
      const r = pt.radius * (0.45 + 0.55 * life);

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r * 2.1, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${pHue}, 100%, 40%, ${(0.32 * life).toFixed(3)})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${pHue}, 100%, 52%, ${(0.94 * life).toFixed(3)})`;
      ctx.fill();
    }

    const activeMouse = inputMode === "mouse" && hasMousePointer && Math.hypot(targetX - headX, targetY - headY) >= 0.5;
    if (points.length > 1 || particles.length > 0 || isTouchActive || isTouchHeld || holdStrength > 0.02 || activeMouse) {
      rafId = window.requestAnimationFrame(renderTrail);
    } else {
      points.length = 0;
      particles.length = 0;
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
        inputMode = "touch";
        activeTouchPointerId = event.pointerId;
        isTouchActive = true;
        isTouchHeld = true;
        isScrollTracking = false;
        holdStrength = 0.85;
        lastTouchAt = now;
        lastHoldParticleAt = now;
        hue = (hue + 67) % 360;

        pushTouchSample(event.clientX, event.clientY, now, true);
        spawnTouchParticles(event.clientX, event.clientY, hue, 8, now);
        spawnRipple(event.clientX, event.clientY, hue, true);
        renderTrail(now);
        scheduleTrail();
        return;
      }

      if (event.button !== 0) return;
      inputMode = "mouse";
      isTouchActive = false;
      isTouchHeld = false;
      lastMouseAt = now;
      spawnRipple(event.clientX, event.clientY, hue, false);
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
            pushTouchSample(samples[i].clientX, samples[i].clientY, now, false);
          }
        } else {
          pushTouchSample(event.clientX, event.clientY, now, false);
        }

        scheduleTrail();
        return;
      }

      inputMode = "mouse";
      isTouchActive = false;
      isTouchHeld = false;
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
      // Android Chrome fires pointercancel when native scrolling or long-press starts;
      // keep hold/scroll continuity active until physical touch ends.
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

  // Passive Touch/Scroll Continuity Bridge for Android Chrome & iOS Safari:
  // Tracks physical touch presence across long-press pointercancel and native vertical scrolling.
  document.addEventListener(
    "touchstart",
    (event) => {
      if (!event.touches || event.touches.length === 0) return;
      const touch = event.changedTouches?.[0] || event.touches[0];
      activeTouchId = touch.identifier;
      physicalTouchDown = true;
      inputMode = "touch";
      lastTouchAt = performance.now();
      if (!isTouchActive) {
        isTouchActive = true;
        isTouchHeld = true;
        holdStrength = Math.max(holdStrength, 0.85);
        pushTouchSample(touch.clientX, touch.clientY, lastTouchAt, true);
        scheduleTrail();
      }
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
      pushTouchSample(touch.clientX, touch.clientY, now, false);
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
  document.addEventListener("touchcancel", (event) => {
    // Only mark scroll-tracking; keep ribbon fading naturally rather than abrupt stop
    if (!event.touches || event.touches.length === 0) {
      activeTouchId = null;
      physicalTouchDown = false;
      isTouchActive = false;
      isTouchHeld = false;
      isScrollTracking = true;
      lastTouchAt = performance.now();
    }
  }, { passive: true, capture: true });

  window.addEventListener(
    "scroll",
    () => {
      const curScrollX = window.scrollX || window.pageXOffset || 0;
      const curScrollY = window.scrollY || window.pageYOffset || 0;
      const dxScroll = curScrollX - lastScrollX;
      const dyScroll = curScrollY - lastScrollY;
      lastScrollX = curScrollX;
      lastScrollY = curScrollY;

      if (Math.abs(dxScroll) < 0.25 && Math.abs(dyScroll) < 0.25) return;

      for (let i = 0; i < points.length; i++) {
        if (points[i].touch) {
          points[i].x -= dxScroll;
          points[i].y -= dyScroll;
        }
      }
      for (let i = 0; i < particles.length; i++) {
        particles[i].x -= dxScroll;
        particles[i].y -= dyScroll;
      }

      const now = performance.now();
      const scrollDist = Math.hypot(dxScroll, dyScroll);
      const isRecentTouchScroll =
        inputMode === "touch" &&
        now - lastMouseAt > 300 &&
        (physicalTouchDown || isTouchActive || isTouchHeld || isScrollTracking);

      if (isRecentTouchScroll && headX > -50 && headY > -50) {
        lastTouchAt = now;
        hue = (hue + Math.min(20, Math.max(4.0, scrollDist * 0.28))) % 360;
        const last = points[points.length - 1];
        if (!last || last.breakBefore || Math.hypot(headX - last.x, headY - last.y) >= 2.2) {
          points.push({ x: headX, y: headY, t: now, hue, touch: true, breakBefore: false });
          if (points.length > 52) points.shift();
          if (scrollDist >= 7) {
            spawnTouchParticles(headX, headY, hue, 1, now);
          }
        }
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
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("orientationchange", resizeCanvas);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", resizeCanvas, { passive: true });
  }
  resizeCanvas();
}

/* --------------------------------------------------------------------------
   9. Energetic 3D Psycho-Style Character Idle, Gaze, Expression & Blink Animation
   -------------------------------------------------------------------------- */
function initPsychoCharacter() {
  const stage = document.getElementById("psycho-companion");
  const head = document.getElementById("psycho-head");
  const body = document.getElementById("psycho-body");
  const brows = document.getElementById("psycho-brows");
  const mouth = document.getElementById("psycho-mouth");
  const pupilLeft = document.getElementById("psycho-pupil-l");
  const pupilRight = document.getElementById("psycho-pupil-r");
  if (!stage || !head || !pupilLeft || !pupilRight) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const gazePoints = [
    { x: -4.8, y: 0 },     // crisp left
    { x: 4.8, y: 0 },      // crisp right
    { x: -3.6, y: -2.2 },  // confident up-left
    { x: 4.0, y: -1.8 },   // confident up-right
    { x: 0, y: -3.2 },     // look up
    { x: 3.4, y: 2.2 },    // down-right
    { x: 0, y: 0 }         // center lock
  ];

  let targetEyeX = 0;
  let targetEyeY = 0;
  let curEyeX = 0;
  let curEyeY = 0;
  let curHeadRot = 0;
  let curBodyRot = 0;
  let gazeIndex = 0;
  let isVisible = true;
  let pointerPeekUntil = 0;
  let rafId = 0;
  let gazeTimerId = 0;
  let blinkTimerId = 0;

  function scheduleNextGaze() {
    window.clearTimeout(gazeTimerId);
    const delay = 1150 + Math.random() * 1450;
    gazeTimerId = window.setTimeout(() => {
      if (isVisible && performance.now() > pointerPeekUntil) {
        gazeIndex = (gazeIndex + 1 + Math.floor(Math.random() * 2)) % gazePoints.length;
        targetEyeX = gazePoints[gazeIndex].x;
        targetEyeY = gazePoints[gazeIndex].y;
      }
      scheduleNextGaze();
    }, delay);
  }

  function triggerBlink(allowDouble = true) {
    if (!isVisible) return;
    stage.classList.add("is-blinking");
    window.setTimeout(() => {
      stage.classList.remove("is-blinking");
      if (allowDouble && Math.random() < 0.28) {
        window.setTimeout(() => triggerBlink(false), 150);
      }
    }, 115);
  }

  function scheduleNextBlink() {
    window.clearTimeout(blinkTimerId);
    const delay = 2200 + Math.random() * 2600;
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

    curEyeX += (targetEyeX - curEyeX) * 0.11;
    curEyeY += (targetEyeY - curEyeY) * 0.11;

    const energeticSway = Math.sin(now * 0.0017) * 2.3;
    const bounceWave = Math.sin(now * 0.0024);
    const targetHeadRot = curEyeX * 0.88 + energeticSway;
    const targetBodyRot = curEyeX * 0.26 - energeticSway * 0.45;
    curHeadRot += (targetHeadRot - curHeadRot) * 0.085;
    curBodyRot += (targetBodyRot - curBodyRot) * 0.075;

    const headOffsetX = curEyeX * 0.42;
    const headOffsetY = curEyeY * 0.34 + bounceWave * 1.8;

    pupilLeft.setAttribute("transform", `translate(${curEyeX.toFixed(2)}, ${curEyeY.toFixed(2)})`);
    pupilRight.setAttribute("transform", `translate(${curEyeX.toFixed(2)}, ${curEyeY.toFixed(2)})`);
    head.setAttribute(
      "transform",
      `translate(${headOffsetX.toFixed(2)}, ${headOffsetY.toFixed(2)}) rotate(${curHeadRot.toFixed(2)} 90 112)`
    );

    if (body) {
      const bodyOffsetX = (curEyeX * 0.14).toFixed(2);
      body.setAttribute("transform", `translate(${bodyOffsetX}, 0) rotate(${curBodyRot.toFixed(2)} 90 168)`);
    }

    if (brows) {
      const browLift = (-Math.abs(curEyeX) * 0.18 + curEyeY * 0.35 + bounceWave * 0.85).toFixed(2);
      const browTilt = (curEyeX * 0.55).toFixed(2);
      brows.setAttribute("transform", `translate(0, ${browLift}) rotate(${browTilt} 90 70)`);
    }

    if (mouth) {
      const smirkShift = (curEyeX * 0.15).toFixed(2);
      const smirkLift = (Math.cos(now * 0.0021) * 0.7).toFixed(2);
      mouth.setAttribute("transform", `translate(${smirkShift}, ${smirkLift})`);
    }

    rafId = window.requestAnimationFrame(tick);
  }

  const heroSection = document.getElementById("home");
  if (heroSection) {
    heroSection.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType && event.pointerType !== "mouse") return;
        const rect = stage.getBoundingClientRect();
        if (rect.width === 0) return;
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.38;
        const nx = Math.max(-1, Math.min(1, (event.clientX - cx) / 280));
        const ny = Math.max(-1, Math.min(1, (event.clientY - cy) / 230));
        targetEyeX = nx * 5.0;
        targetEyeY = ny * 3.5;
        pointerPeekUntil = performance.now() + 1400;
      },
      { passive: true }
    );
  }

  if ("IntersectionObserver" in window && heroSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !rafId) {
            rafId = window.requestAnimationFrame(tick);
          } else if (!isVisible && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(heroSection);
  }

  scheduleNextGaze();
  scheduleNextBlink();
  rafId = window.requestAnimationFrame(tick);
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
