document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     1. Theme Management (localStorage)
     ========================================= */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  function updateThemeAriaLabel() {
    const current = htmlEl.getAttribute("data-theme");
    themeToggleBtn.setAttribute(
      "aria-label",
      current === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }
  updateThemeAriaLabel();

  themeToggleBtn.addEventListener("click", () => {
    const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
    updateThemeAriaLabel();
  });

  /* =========================================
     2. Mobile Hamburger Navigation
     ========================================= */
  const menuToggleBtn = document.getElementById("menu-toggle");
  const navLinksList = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");

  menuToggleBtn.addEventListener("click", () => {
    const isExpanded = menuToggleBtn.getAttribute("aria-expanded") === "true";
    menuToggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    navLinksList.classList.toggle("open");
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinksList.classList.remove("open");
      menuToggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* =========================================
     3. Active Section Link on Scroll
     ========================================= */
  const sections = document.querySelectorAll("main section[id]");

  function highlightActiveNav() {
    const scrollPos = window.scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (matchingLink) {
        if (scrollPos >= top && scrollPos < top + height) {
          navItems.forEach((item) => item.classList.remove("active"));
          matchingLink.classList.add("active");
        }
      }
    });
  }

  window.addEventListener("scroll", highlightActiveNav, { passive: true });
  highlightActiveNav();

  /* =========================================
     4. Interactive Project Filtering
     ========================================= */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFilter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = selectedFilter === "all" || category === selectedFilter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  /* =========================================
     5. Project Details Modal (Accessible)
     ========================================= */
  const projectData = {
    taskflow: {
      title: "TaskFlow Workspace",
      overview:
        "A real-time collaborative task management board engineered for small product teams needing low-latency updates and keyboard-driven workflows.",
      features: [
        "Drag-and-drop columns with optimistic UI updates and rollback handling.",
        "WebSocket event broadcasting for instant multi-user synchronization.",
        "IndexedDB local cache allowing offline task creation."
      ],
      challenges:
        "Resolved concurrent edit conflicts by implementing server-assigned version timestamps and deterministic state reconciliation.",
      tags: ["JavaScript", "Node.js", "PostgreSQL", "WebSockets"],
      demo: "https://example.com",
      repo: "https://github.com"
    },
    "prism-ui": {
      title: "Prism Design System",
      overview:
        "A modular CSS and Vanilla JavaScript component library created to standardize accessible UI patterns across multiple web products.",
      features: [
        "Semantic CSS custom properties supporting instant light/dark theme switching.",
        "WCAG 2.1 AA compliant focus management for modals, tabs, and dropdowns.",
        "Zero external runtime dependencies under 6KB gzipped."
      ],
      challenges:
        "Engineered predictable keyboard navigation (roving tabindex and Escape-key dismissal) without relying on heavy UI frameworks.",
      tags: ["HTML5", "CSS3", "ARIA", "Vanilla JS"],
      demo: "https://example.com",
      repo: "https://github.com"
    },
    apipulse: {
      title: "API Pulse Monitor",
      overview:
        "A developer diagnostic tool for inspecting HTTP response times, headers, and payload structure changes across staging and production APIs.",
      features: [
        "Automated JSON schema comparison highlighting breaking field changes.",
        "Historical latency percentiles (p50, p95, p99) rendered cleanly.",
        "Exportable cURL and Fetch snippets for rapid debugging."
      ],
      challenges:
        "Handled CORS restrictions cleanly via a lightweight Node.js proxy worker with strict rate limiting.",
      tags: ["TypeScript", "Node.js", "REST", "Docker"],
      demo: "https://example.com",
      repo: "https://github.com"
    },
    finledger: {
      title: "FinLedger Analytics",
      overview:
        "A privacy-first personal finance tracker that parses bank CSV exports locally and visualizes monthly spending trends.",
      features: [
        "Client-side CSV parser supporting multiple bank statement formats.",
        "Rule-based transaction categorization engine.",
        "Interactive, responsive SVG bar and trend charts."
      ],
      challenges:
        "Normalized inconsistent date and currency formats across regional bank CSV exports using a configurable mapping pipeline.",
      tags: ["React", "SVG Charts", "Express", "SQLite"],
      demo: "https://example.com",
      repo: "https://github.com"
    },
    svgforge: {
      title: "SVG Path Optimizer",
      overview:
        "A browser utility that cleans exported vector graphics by stripping editor metadata and reducing floating-point precision.",
      features: [
        "Real-time visual diff comparing original vs. optimized SVG output.",
        "Adjustable decimal precision slider with instant byte-size readout.",
        "One-click copy as inline SVG or CSS data URI."
      ],
      challenges:
        "Preserved visual curve fidelity during path coordinate rounding by analyzing viewBox scale ratios.",
      tags: ["JavaScript", "DOMParser", "CSS Grid"],
      demo: "https://example.com",
      repo: "https://github.com"
    },
    weathercanvas: {
      title: "ChronoCast Weather",
      overview:
        "A fast, distraction-free weather dashboard delivering hourly temperature, wind, and precipitation insights.",
      features: [
        "Debounced city autocomplete search with keyboard selection.",
        "Client-side TTL caching in sessionStorage to minimize redundant API calls.",
        "Adaptive typography and high-contrast cards for outdoor readability."
      ],
      challenges:
        "Gracefully handled network timeouts and missing hourly metrics with clear fallback states.",
      tags: ["HTML5", "CSS Variables", "Fetch API"],
      demo: "https://example.com",
      repo: "https://github.com"
    }
  };

  const modal = document.getElementById("project-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCloseBtn = document.getElementById("modal-close");
  const detailButtons = document.querySelectorAll(".details-btn");
  let lastFocusedElement = null;

  function openModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    lastFocusedElement = document.activeElement;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-overview").textContent = data.overview;
    document.getElementById("modal-challenges").textContent = data.challenges;
    document.getElementById("modal-demo").href = data.demo;
    document.getElementById("modal-repo").href = data.repo;

    const featuresEl = document.getElementById("modal-features");
    featuresEl.innerHTML = "";
    data.features.forEach((feat) => {
      const li = document.createElement("li");
      li.textContent = feat;
      featuresEl.appendChild(li);
    });

    const tagsEl = document.getElementById("modal-tags");
    tagsEl.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "pill";
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-project"));
    });
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  /* =========================================
     6. Copy Email & Toast Notification
     ========================================= */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailText = document.getElementById("email-text").textContent.trim();
  const toastEl = document.getElementById("toast");
  let toastTimeout;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailText);
      showToast("Email copied to clipboard!");
    } catch {
      showToast("Email: " + emailText);
    }
  });

  /* =========================================
     7. Contact Form Real-Time Validation
     ========================================= */
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const formSuccess = document.getElementById("form-success");

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    errorEl.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
    return !message;
  }

  function validateName() {
    const val = nameInput.value.trim();
    if (!val) return setFieldError(nameInput, "name-error", "Please enter your name.");
    if (val.length < 2) return setFieldError(nameInput, "name-error", "Name must be at least 2 characters.");
    return setFieldError(nameInput, "name-error", "");
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) return setFieldError(emailInput, "email-error", "Please enter your email address.");
    if (!emailRegex.test(val)) return setFieldError(emailInput, "email-error", "Please enter a valid email address.");
    return setFieldError(emailInput, "email-error", "");
  }

  function validateMessage() {
    const val = messageInput.value.trim();
    if (!val) return setFieldError(messageInput, "message-error", "Please enter a message.");
    if (val.length < 10) return setFieldError(messageInput, "message-error", "Message must be at least 10 characters.");
    return setFieldError(messageInput, "message-error", "");
  }

  nameInput.addEventListener("input", validateName);
  emailInput.addEventListener("input", validateEmail);
  messageInput.addEventListener("input", validateMessage);

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isMessageValid) {
      contactForm.reset();
      formSuccess.hidden = false;
      showToast("Message sent successfully!");
      setTimeout(() => {
        formSuccess.hidden = true;
      }, 5000);
    }
  });

  /* =========================================
     8. Scroll-Reveal & Dynamic Year
     ========================================= */
  document.getElementById("current-year").textContent = new Date().getFullYear();

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  }
});
