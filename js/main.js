/* ============================================
   PORTFOLIO — main.js
   Renders dynamic content from data.js
   Requires data.js loaded before this file
   ============================================ */

/* ---- Inject personal data into DOM ---- */
function renderData() {
  const d = PORTFOLIO;

  /* Titles / meta */
  document.title = `Portfolio — ${d.name}`;

  /* Nav brand */
  const brand = document.querySelector('.nav-brand');
  if (brand) brand.textContent = d.initials + '.';

  /* Hero */
  const hl = document.querySelector('.hero-headline');
  if (hl) {
    hl.innerHTML = `${d.heroLine1}<br/><span class="accent-word">${d.heroLine2}</span>`;
  }
  const sub = document.querySelector('.hero-sub');
  if (sub) sub.textContent = d.heroSub;

  /* CV download links */
  document.querySelectorAll('[data-cv-link]').forEach(el => {
    el.href = d.cvPath;
  });

  /* Email links */
  document.querySelectorAll('[data-email-link]').forEach(el => {
    el.href = `mailto:${d.email}`;
  });

  /* Social links */
  const liEl = document.querySelector('[data-social="linkedin"]');
  const ghEl = document.querySelector('[data-social="github"]');
  if (liEl) liEl.href = d.socials.linkedin;
  if (ghEl) ghEl.href = d.socials.github;

  /* Contact section */
  const ct = document.querySelector('.contact-title');
  const cs = document.querySelector('.contact-sub');
  if (ct) ct.textContent = d.contactHeadline;
  if (cs) cs.textContent = d.contactSub;

  /* Footer year */
  const yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = new Date().getFullYear();

  /* Footer name */
  const fn = document.querySelector('[data-footer-name]');
  if (fn) fn.textContent = d.name;

  /* Render projects */
  renderProjects(d.projects);

  /* Render skills */
  renderSkills(d.skills);
}

/* ---- Projects Grid ---- */
function renderProjects(projects) {
  const grid = document.querySelector('.projects-grid');
  if (!grid) return;

  grid.innerHTML = projects.map((p, i) => `
    <article class="project-card neu-card" data-index="${i}">
      <div class="project-thumb">
        <img
          src="${p.image}"
          alt="${p.title}"
          loading="lazy"
          onerror="this.src='assets/images/placeholder.svg'"
        />
      </div>
      <div class="project-body">
        <span class="project-tag section-eyebrow">${p.tag}</span>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <a class="project-link neu-btn" href="${p.link}" ${p.link !== '#' ? 'target="_blank" rel="noopener"' : ''}>
          Details
          <span class="material-symbols-outlined">arrow_forward</span>
        </a>
      </div>
    </article>
  `).join('');
}

/* ---- Skills Grid ---- */
function renderSkills(skills) {
  const grid = document.querySelector('.skills-grid');
  if (!grid) return;

  grid.innerHTML = skills.map(s => `
    <div class="skill-item">
      <span class="material-symbols-outlined" aria-hidden="true">${s.icon}</span>
      <span>${s.label}</span>
    </div>
  `).join('');
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', renderData);
