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
   8. Subtle Pink Neon Cursor Trail & Click Ripple (Desktop Fine Pointer)
   -------------------------------------------------------------------------- */
function initPinkCursorTrail() {
  const canvas = document.getElementById("cursor-trail");
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!isFinePointer || prefersReducedMotion) {
    if (canvas) canvas.style.display = "none";
    return;
  }

  const ctx = canvas ? canvas.getContext("2d") : null;
  const maxAgeMs = 300;
  const points = [];
  let width = 0;
  let height = 0;
  let targetX = -100;
  let targetY = -100;
  let headX = -100;
  let headY = -100;
  let hasPointer = false;
  let rafId = 0;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function renderTrail(now) {
    if (!ctx) {
      rafId = 0;
      return;
    }

    if (hasPointer) {
      const dx = targetX - headX;
      const dy = targetY - headY;
      const dist = Math.hypot(dx, dy);

      if (dist >= 0.6) {
        headX += dx * 0.45;
        headY += dy * 0.45;
        const last = points[points.length - 1];
        if (!last || Math.hypot(headX - last.x, headY - last.y) >= 1.5) {
          points.push({ x: headX, y: headY, t: now });
          if (points.length > 32) points.shift();
        }
      }
    }

    while (points.length > 0 && now - points[0].t > maxAgeMs) {
      points.shift();
    }

    ctx.clearRect(0, 0, width, height);

    if (points.length > 1) {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        const next = points[i + 1] || p1;
        const midX = (p1.x + next.x) * 0.5;
        const midY = (p1.y + next.y) * 0.5;
        const prevMidX = i === 1 ? p0.x : (p0.x + p1.x) * 0.5;
        const prevMidY = i === 1 ? p0.y : (p0.y + p1.y) * 0.5;

        const life = Math.max(0, 1 - (now - p1.t) / maxAgeMs);
        const progress = i / (points.length - 1);
        const alpha = Math.pow(life, 1.5) * (0.12 + 0.65 * progress);
        const lineWidth = 0.5 + 1.8 * progress * life;

        ctx.beginPath();
        ctx.moveTo(prevMidX, prevMidY);
        ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
        ctx.strokeStyle = `rgba(255, 46, 147, ${alpha.toFixed(3)})`;
        ctx.lineWidth = lineWidth;
        ctx.shadowColor = "rgba(255, 46, 147, 0.8)";
        ctx.shadowBlur = 9;
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = `rgba(255, 210, 234, ${(alpha * 0.65).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.4, lineWidth * 0.42);
        ctx.stroke();
      }
    }

    const settled = !hasPointer || Math.hypot(targetX - headX, targetY - headY) < 0.6;
    if (points.length > 1 || !settled) {
      rafId = window.requestAnimationFrame(renderTrail);
    } else {
      points.length = 0;
      ctx.clearRect(0, 0, width, height);
      rafId = 0;
    }
  }

  function scheduleTrail() {
    if (!rafId && ctx) {
      rafId = window.requestAnimationFrame(renderTrail);
    }
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!hasPointer) {
        headX = targetX;
        headY = targetY;
        hasPointer = true;
        points.push({ x: headX, y: headY, t: performance.now() });
      }

      scheduleTrail();
    },
    { passive: true }
  );

  const clearTrail = () => {
    hasPointer = false;
  };

  document.documentElement.addEventListener("mouseleave", clearTrail);
  window.addEventListener("blur", clearTrail);
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  document.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      if (event.button !== 0) return;

      const ripple = document.createElement("span");
      ripple.className = "cursor-ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);

      const cleanup = () => ripple.remove();
      ripple.addEventListener("animationend", cleanup, { once: true });
      window.setTimeout(cleanup, 400);
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   9. Utility: HTML Escaping
   -------------------------------------------------------------------------- */
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
