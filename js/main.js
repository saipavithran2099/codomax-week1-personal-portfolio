/**
 * Personal Portfolio Interactive Script
 * Handles theme toggle, mobile navigation, scroll progress,
 * active link tracking, role typing animation, filters, modal, and contact form validation.
 */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initTypingEffect();
  initScrollEffects();
  initFilters();
  initProjectModal();
  initContactForm();
  setFooterYear();
});

function initTheme() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

  applyTheme(savedTheme);

  toggleBtn?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("portfolio-theme", next);
  });

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    if (icon) {
      icon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
  }
}

function initNavigation() {
  const hamburger = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");

  hamburger?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger?.setAttribute("aria-expanded", "false");
    });
  });
}

function initTypingEffect() {
  const target = document.getElementById("typedRole");
  if (!target) return;

  const phrases = [
    "responsive web applications",
    "modern React.js interfaces",
    "Node.js & Express REST APIs",
    "MySQL-backed full stack systems",
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = phrases[phraseIndex];
    target.textContent = deleting
      ? current.slice(0, charIndex - 1)
      : current.slice(0, charIndex + 1);

    charIndex += deleting ? -1 : 1;

    let delay = deleting ? 45 : 85;
    if (!deleting && charIndex === current.length) {
      deleting = true;
      delay = 1600;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }

    window.setTimeout(tick, delay);
  }

  tick();
}

function initScrollEffects() {
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const updateOnScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollTop > 24);
    }

    let currentId = "home";
    sections.forEach((section) => {
      if (scrollTop >= section.offsetTop - 140) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  // Reveal elements and animate skill bars on intersection
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");

        const fills = entry.target.querySelectorAll(".skill-fill");
        fills.forEach((fill) => {
          fill.style.width = fill.dataset.width || "0%";
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function initFilters() {
  setupFilterGroup("[data-skill-filter]", "[data-skill-category]", "skillFilter", "skillCategory");
  setupFilterGroup("[data-project-filter]", "[data-project-category]", "projectFilter", "projectCategory");
}

function setupFilterGroup(buttonSelector, itemSelector, btnKey, itemKey) {
  const buttons = document.querySelectorAll(buttonSelector);
  const items = document.querySelectorAll(itemSelector);

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset[btnKey];
      buttons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      items.forEach((item) => {
        const match = value === "all" || item.dataset[itemKey] === value;
        item.classList.toggle("hidden", !match);
      });
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const titleEl = document.getElementById("modalTitle");
  const stackEl = document.getElementById("modalStack");
  const summaryEl = document.getElementById("modalSummary");
  const closeBtn = document.getElementById("modalClose");

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!modal || !titleEl || !stackEl || !summaryEl) return;
      titleEl.textContent = btn.dataset.title || "";
      stackEl.textContent = `Tech Stack: ${btn.dataset.stack || ""}`;
      summaryEl.textContent = btn.dataset.summary || "";
      modal.hidden = false;
    });
  });

  const closeModal = () => {
    if (modal) modal.hidden = true;
  };

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) closeModal();
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById("contactName"),
      error: document.getElementById("nameError"),
      validate: (val) => (val.trim().length >= 2 ? "" : "Please enter at least 2 characters."),
    },
    email: {
      input: document.getElementById("contactEmail"),
      error: document.getElementById("emailError"),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? "" : "Please enter a valid email address.",
    },
    subject: {
      input: document.getElementById("contactSubject"),
      error: document.getElementById("subjectError"),
      validate: (val) => (val.trim().length >= 3 ? "" : "Please enter a subject (min 3 characters)."),
    },
    message: {
      input: document.getElementById("contactMessage"),
      error: document.getElementById("messageError"),
      validate: (val) => (val.trim().length >= 10 ? "" : "Message must be at least 10 characters."),
    },
  };

  const feedback = document.getElementById("formFeedback");

  Object.values(fields).forEach(({ input, error, validate }) => {
    input?.addEventListener("input", () => {
      if (error) error.textContent = validate(input.value);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    Object.values(fields).forEach(({ input, error, validate }) => {
      const msg = validate(input?.value || "");
      if (error) error.textContent = msg;
      if (msg) isValid = false;
    });

    if (!feedback) return;

    if (!isValid) {
      feedback.textContent = "Please correct the highlighted fields above.";
      feedback.className = "form-feedback error";
      return;
    }

    const senderName = fields.name.input?.value.trim() || "Friend";
    feedback.textContent = `Thank you, ${senderName}! Your message has been validated and recorded locally.`;
    feedback.className = "form-feedback success";
    form.reset();
  });
}

function setFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
