import {
  PROFILE,
  MARQUEE_ITEMS,
  UIUX_PROJECTS,
  DESIGN_METHOD_STEPS,
  GRAPHIC_PROJECTS,
  CAPABILITIES,
  STRENGTHS,
  TOOLS,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
} from "./data.js";

/* ==========================================================================
   Render Content from data.js
   ========================================================================== */
function renderHero() {
  document.getElementById("heroTagline").textContent = PROFILE.tagline;
  document.getElementById("heroBio").textContent = PROFILE.bio;
  document.getElementById("heroExperience").textContent = PROFILE.experience;
  document.getElementById("snapshotSummary").textContent = PROFILE.snapshot.summary;

  const metricsEl = document.getElementById("snapshotMetrics");
  metricsEl.innerHTML = PROFILE.snapshot.metrics
    .map(
      (m) => `
      <div class="metric-box">
        <span class="metric-value" data-count="${m.value}" data-pad="${m.pad}">00</span>
        <span class="metric-label">${m.label}</span>
      </div>`
    )
    .join("");
}

function renderMarquee() {
  const track = document.getElementById("marqueeTrack");
  const itemsHtml = MARQUEE_ITEMS.map(
    (item) => `<span class="marquee-item">${item} <span class="marquee-sep">✦</span></span>`
  ).join("");
  // Duplicate for seamless infinite loop
  track.innerHTML = itemsHtml + itemsHtml;
}

function renderUIUX() {
  const grid = document.getElementById("uiuxGrid");
  grid.innerHTML = UIUX_PROJECTS.map((proj, idx) => {
    const tagsHtml = proj.tags
      ? `<div class="tag-row">${proj.tags
          .map((t) => `<span class="tag-chip">${t}</span>`)
          .join("")}</div>`
      : "";

    const highlightsHtml = proj.highlights
      ? `<ul class="highlight-list">${proj.highlights
          .map((h) => `<li>${h}</li>`)
          .join("")}</ul>`
      : "";

    const linksHtml = proj.links
      .map((link) => {
        const cls =
          link.variant === "primary"
            ? "btn btn-primary btn-sm"
            : link.variant === "primary-light"
            ? "btn btn-light btn-sm"
            : link.variant === "outline"
            ? "btn btn-outline btn-sm"
            : "btn btn-dark btn-sm";
        return `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="${cls}">${link.label} ↗</a>`;
      })
      .join("");

    return `
      <article class="bento-card ${proj.theme} tilt-card reveal" data-tilt style="--delay: ${
      idx * 90
    }ms">
        <div>
          <span class="card-eyebrow">${proj.badge}</span>
          <h3>${proj.title}</h3>
          <p>${proj.description}</p>
          ${highlightsHtml}
        </div>
        ${tagsHtml}
        <div class="card-actions">${linksHtml}</div>
      </article>
    `;
  }).join("");
}

function renderDesignMethod() {
  const stepsEl = document.getElementById("methodSteps");
  const detailEl = document.getElementById("methodDetail");
  let activeIndex = 0;

  function updateMethod(index) {
    activeIndex = index;
    stepsEl.querySelectorAll(".method-step-btn").forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === activeIndex);
      btn.setAttribute("aria-selected", String(idx === activeIndex));
    });
    const current = DESIGN_METHOD_STEPS[activeIndex];
    detailEl.innerHTML = `<strong>${current.step} · ${current.title}:</strong> ${current.summary}`;
  }

  stepsEl.innerHTML = DESIGN_METHOD_STEPS.map(
    (item, idx) => `
      <button type="button" class="method-step-btn" role="tab" data-step="${idx}">
        <span>${item.step}</span>
        <strong>${item.title}</strong>
      </button>`
  ).join("");

  stepsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".method-step-btn");
    if (!btn) return;
    updateMethod(Number(btn.dataset.step));
  });

  updateMethod(0);
}

function renderGraphicDesign() {
  const filtersEl = document.getElementById("graphicFilters");
  const gridEl = document.getElementById("graphicGrid");

  filtersEl.innerHTML = `<span class="filter-btn is-active">Social Media Campaigns</span>`;

  gridEl.innerHTML = GRAPHIC_PROJECTS.map(
    (item, idx) => `
      <article class="graphic-card reveal is-visible" style="--card-accent: ${
        item.accent
      }; --delay: ${idx * 70}ms">
        <div class="graphic-card__poster">
          <span class="graphic-badge">${item.category}</span>
          <div class="graphic-card__headline">${item.subtitle}</div>
        </div>
        <div class="graphic-card__body">
          <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
          <div class="graphic-card__actions">
            <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn btn-light btn-sm">
              View PDF ↗
            </a>
            <button type="button" class="btn btn-glass btn-sm" data-preview="${item.id}">
              Quick View
            </button>
          </div>
        </div>
      </article>`
  ).join("");
}

function renderCapabilities() {
  const grid = document.getElementById("capabilitiesGrid");
  grid.innerHTML = CAPABILITIES.map(
    (cap, idx) => `
      <article class="cap-card cap-card--${cap.theme} reveal" style="--delay: ${idx * 90}ms">
        <span class="card-eyebrow ${cap.theme !== "light" ? "card-eyebrow--light" : ""}">${
      cap.index
    }</span>
        <h3>${cap.title}</h3>
        <p>${cap.description}</p>
        <div class="skill-pills">
          ${cap.skills.map((s) => `<span class="skill-pill">${s}</span>`).join("")}
        </div>
      </article>`
  ).join("");
}

function renderResumeAndContact() {
  document.getElementById("resumeBtn").href = PROFILE.resumeUrl;
  document.getElementById("strengthList").innerHTML = STRENGTHS.map(
    (s) => `<li>${s}</li>`
  ).join("");
  document.getElementById("toolsList").innerHTML = TOOLS.map(
    (t) => `
      <div class="tool-item">
        <strong>${t.name}</strong>
        <span>${t.role}</span>
      </div>`
  ).join("");

  document.getElementById("experienceList").innerHTML = EXPERIENCE.map(
    (exp) => `
      <div class="timeline-item">
        <div class="timeline-item__head">
          <strong>${exp.role}</strong>
          <span class="timeline-item__period">${exp.period}</span>
        </div>
        <div class="timeline-item__sub">${exp.company}</div>
        <ul class="timeline-points">
          ${exp.points.map((pt) => `<li>${pt}</li>`).join("")}
        </ul>
      </div>`
  ).join("");

  document.getElementById("educationList").innerHTML = EDUCATION.map(
    (edu) => `
      <div class="timeline-item">
        <div class="timeline-item__head">
          <strong>${edu.degree}</strong>
          <span class="timeline-item__period">${edu.period}</span>
        </div>
        <div class="timeline-item__sub">${edu.school}</div>
      </div>`
  ).join("");

  document.getElementById("certList").innerHTML = CERTIFICATIONS.map(
    (cert) => `<li>${cert}</li>`
  ).join("");

  const emailLink = document.getElementById("emailLink");
  emailLink.href = `mailto:${PROFILE.email}`;
  document.getElementById("emailText").textContent = PROFILE.email;
  document.getElementById("linkedinLink").href = PROFILE.linkedin;
  document.getElementById("githubLink").href = PROFILE.github;

  const copyBtn = document.getElementById("copyEmailBtn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      copyBtn.textContent = "Email Copied ✓";
      setTimeout(() => {
        copyBtn.textContent = "Copy Email";
      }, 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  });
}

/* ==========================================================================
   Dynamic Scroll, Parallax, Tilt & Modal Interactions
   ========================================================================== */
function initScrollEffects() {
  const progressBar = document.getElementById("scrollProgressBar");
  const parallaxEls = document.querySelectorAll("[data-parallax]");

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;

    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || "0.1");
      el.style.transform = `translate3d(0, ${scrollTop * speed}px, 0)`;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll-triggered reveals
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Active nav link tracking
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[data-nav]");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => {
            a.classList.toggle("is-active", a.dataset.nav === id);
          });
        }
      });
    },
    { threshold: 0.35 }
  );
  sections.forEach((sec) => navObserver.observe(sec));
}

function initCounters() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const pad = Number(el.dataset.pad || 2);
    let current = 0;
    const duration = 900;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = Math.round(eased * target);
      el.textContent = String(current).padStart(pad, "0");
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

function initCursorAndTilt() {
  const glow = document.getElementById("cursorGlow");
  if (window.matchMedia("(hover: hover)").matches && glow) {
    window.addEventListener(
      "pointermove",
      (e) => {
        glow.classList.add("is-active");
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      },
      { passive: true }
    );
  }

  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(
        2
      )}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function initModal() {
  const modal = document.getElementById("previewModal");
  const closeBtn = document.getElementById("modalClose");

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-preview]");
    if (!trigger) return;
    const item = GRAPHIC_PROJECTS.find((p) => p.id === trigger.dataset.preview);
    if (!item) return;

    document.getElementById("modalCategory").textContent = item.category.toUpperCase();
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalSubtitle").textContent = item.subtitle;
    document.getElementById("modalDescription").textContent = item.description;
    document.getElementById("modalExternalLink").href = item.url;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  });

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */
renderHero();
renderMarquee();
renderUIUX();
renderDesignMethod();
renderGraphicDesign();
renderCapabilities();
renderResumeAndContact();

initScrollEffects();
initCounters();
initCursorAndTilt();
initMobileNav();
initModal();
