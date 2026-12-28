/* ==========================================================================
   MUHAMMAD SANAN AZEEM — PORTFOLIO INTERACTIVE ENGINE (Zero-Dependency ES6+)
   ========================================================================== */

(() => {
  'use strict';

  const PROFILE = window.PORTFOLIO_PROFILE || {};
  const SHOWCASE = window.PORTFOLIO_SHOWCASE || [];
  const TOOLKIT = window.PORTFOLIO_TOOLKIT || [];
  const PROJECTS = window.PORTFOLIO_PROJECTS || [];
  const TVC_TELEMETRY = window.TVC_TELEMETRY || { runs: [] };

  // =========================================================================
  // MANUAL CONFIG — Plug in your exact CV PDF path & LinkedIn URL here
  // =========================================================================
  const CV_URL = '';       // TODO: e.g. 'downloads/Muhammad_Sanan_Azeem_CV.pdf'
  const LINKEDIN_URL = ''; // TODO: e.g. 'https://www.linkedin.com/in/your-handle/'

  const DISCIPLINES = [
    'All',
    'Marine & Robotics',
    'Aerospace & UAV',
    'Controls & Embedded',
    'Thermal & Fluids',
    'Structures & FEA',
  ];

  const ARCHIVE_CATEGORIES = [
    'All',
    'Hardware & Prototypes',
    'CAD & Drawings',
    'CFD & FEA',
    'Plots & Analysis',
    'Schematics & P&ID',
  ];

  // Build unified visual archive across all projects
  const ALL_MEDIA = [];
  PROJECTS.forEach((p) => {
    (p.images || []).forEach((im, idx) => {
      ALL_MEDIA.push({
        src: im.src,
        caption: im.caption,
        category: im.category,
        projectId: p.id,
        projectCode: p.code,
        projectTitle: p.title,
        indexInProject: idx,
      });
    });
  });

  // App state
  let activeDiscipline = 'All';
  let searchQuery = '';
  let showcaseIndex = 0;
  let activeArchiveCat = 'All';
  let activeArchiveProject = 'all';
  let archiveLimit = 24;
  let currentProjectId = null;
  let currentModalGalleryCat = 'All';

  // Lightbox state
  let lbItems = [];
  let lbIndex = 0;
  let lbZoomed = false;

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/صیّاد/g, '<span lang="ur" dir="rtl" class="ur-text">صیّاد</span> (Sayyad)');
  }

  // Toast feedback
  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  // =========================================================================
  // THEME TOGGLE
  // =========================================================================
  function initTheme() {
    const saved = localStorage.getItem('msa-theme');
    const initial = saved === 'dark' || saved === 'light' ? saved : 'light';
    document.documentElement.setAttribute('data-theme', initial);

    $('#themeToggle')?.addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme');
      const next = curr === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('msa-theme', next);
      showToast(`Switched to ${next === 'dark' ? 'Machined Slate Dark' : 'Drafting Paper Light'} theme`);
    });
  }

  // =========================================================================
  // MOBILE NAV & SCROLL SPY
  // =========================================================================
  function initNav() {
    const btn = $('#mobileMenuBtn');
    const links = $('#navLinks');
    btn?.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    $$('.nav-link').forEach((a) => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        btn?.setAttribute('aria-expanded', 'false');
      });
    });

    const sections = ['overview', 'flagship', 'videos', 'projects', 'gallery', 'capabilities', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              const id = e.target.id;
              $$('.nav-link').forEach((l) => {
                l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((s) => obs.observe(s));
    }
  }

  // =========================================================================
  // HERO SHOWCASE (Auto-rotate with crossfade & progress bar)
  // =========================================================================
  let showcaseTimer = null;
  let showcasePaused = false;
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  function restartShowcaseProgress() {
    const bar = $('#showcaseProgressBar');
    if (!bar || prefersReducedMotion) return;
    bar.classList.remove('is-running');
    void bar.offsetWidth;
    bar.classList.add('is-running');
  }

  function renderShowcase(idx) {
    if (!SHOWCASE.length) return;
    showcaseIndex = (idx + SHOWCASE.length) % SHOWCASE.length;
    const item = SHOWCASE[showcaseIndex];
    $('#showcaseCode').textContent = item.code;
    $('#showcaseDiscipline').textContent = item.discipline;
    const img = $('#showcaseImg');
    img.classList.add('is-swapping');
    setTimeout(() => {
      img.src = item.img;
      img.alt = item.title;
      img.classList.remove('is-swapping');
    }, 120);
    $('#showcaseTitle').textContent = item.title;
    $('#showcaseSub').textContent = item.sub;
    $$('.showcase-tab').forEach((t, i) => {
      const active = i === showcaseIndex;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    $$('.inline-proj-link').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
    });
    restartShowcaseProgress();
  }

  function startShowcaseAuto() {
    if (prefersReducedMotion || SHOWCASE.length < 2) return;
    clearInterval(showcaseTimer);
    showcaseTimer = setInterval(() => {
      if (!showcasePaused && document.visibilityState === 'visible') {
        renderShowcase(showcaseIndex + 1);
      }
    }, 5500);
  }

  function initShowcase() {
    $$('.showcase-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        renderShowcase(Number(tab.dataset.index));
        startShowcaseAuto();
      });
    });
    const card = $('.hero-showcase');
    card?.addEventListener('mouseenter', () => { showcasePaused = true; });
    card?.addEventListener('mouseleave', () => { showcasePaused = false; });
    $('#showcaseOpenBtn')?.addEventListener('click', () => {
      const item = SHOWCASE[showcaseIndex];
      if (item) openProjectModal(item.projectId);
    });
    $$('.inline-proj-link').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
    });
    restartShowcaseProgress();
    startShowcaseAuto();
  }

  // =========================================================================
  // ANIMATED COUNTERS & SCROLL REVEAL
  // =========================================================================
  function initCounters() {
    const els = $$('.stat-value[data-count]');
    if (!els.length || prefersReducedMotion) return;
    const animate = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const target = Number(el.dataset.count) || 0;
      const suffix = el.dataset.suffix || '';
      const dur = 900;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animate(e.target);
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.4 });
      els.forEach((el) => obs.observe(el));
    } else {
      els.forEach(animate);
    }
  }

  function observeReveals() {
    const targets = $$('.reveal:not(.is-visible)');
    if (!targets.length) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '80px 0px 80px 0px' });

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 80 && rect.bottom > -80) {
        el.classList.add('is-visible');
      } else {
        obs.observe(el);
      }
    });
  }

  // =========================================================================
  // DYNAMIC VISUAL HIGHLIGHT FILMSTRIP
  // =========================================================================
  function renderVisualMarquee() {
    const track = $('#visualMarqueeTrack');
    if (!track) return;
    const picks = [];
    // Prioritize flagship projects (AUV, AeroQuest, 1-DOF TVC), then sample others
    ['team-salam-auv', 'aeroquest-dart', 'tvc-gimbal', 'uas-challenge', 'cd-nozzle-matlab', 'brayton-cycle', 'mom-storm-surge', 'fluid-mech-rainwater']
      .forEach((pid) => {
        const p = PROJECTS.find((x) => x.id === pid);
        if (!p || !(p.images || []).length) return;
        const limit = p.pinned ? 3 : 1;
        p.images.slice(0, limit).forEach((im) => {
          picks.push({
            ...im,
            projectId: p.id,
            projectCode: p.code,
            projectTitle: p.title,
          });
        });
      });

    const dup = [...picks, ...picks];
    track.innerHTML = dup.map((m, idx) => `
      <button type="button" class="marquee-item" data-midx="${idx % picks.length}" title="${esc(m.caption)}">
        <img src="${esc(m.src)}" alt="${esc(m.caption)}" loading="lazy" decoding="async">
        <span class="marquee-label">${esc(m.projectTitle.split('—')[0].trim())}</span>
      </button>
    `).join('');

    track.querySelectorAll('.marquee-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(picks, Number(btn.dataset.midx));
      });
    });
  }

  // =========================================================================
  // PINNED FLAGSHIP SPOTLIGHT (AUV, AeroQuest, 1-DOF TVC Rig)
  // =========================================================================
  function renderFlagshipSpotlight() {
    const grid = $('#flagshipGrid');
    if (!grid) return;
    const pinned = PROJECTS.filter((p) => p.pinned);
    const kpiMap = {
      'team-salam-auv': ['6× BLDC', 'IP68 Hull', 'NCNN / OpenCV', 'SAVD 2026'],
      'aeroquest-dart': ['Fixed-Wing UAV', 'CFD Sweeps', 'FEA Checks', 'SolidWorks'],
      'tvc-gimbal': ['1-DOF Gimbal', '50 Hz Loop', 'RMS 8.31°', '13 Downloads'],
    };

    grid.innerHTML = pinned.map((p, i) => {
      const kpis = kpiMap[p.id] || [];
      const imgCount = (p.images || []).length;
      return `<button type="button" class="flagship-card reveal" data-id="${esc(p.id)}" style="transition-delay:${i * 70}ms">
        <div class="flagship-media">
          <img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="eager" decoding="async">
          <span class="flagship-pin">PINNED 0${i + 1}</span>
          <span class="flagship-count">${imgCount} visual${imgCount === 1 ? '' : 's'}</span>
        </div>
        <div class="flagship-body">
          <span class="flagship-disc">${esc(p.discipline)}</span>
          <h3 class="flagship-title">${esc(p.title)}</h3>
          <p class="flagship-summary">${esc(p.summary)}</p>
          ${p.tradeoffLine ? `<div class="tradeoff-pill"><span>TRADEOFF</span>${esc(p.tradeoffLine)}</div>` : ''}
          <div class="flagship-kpis">
            ${kpis.map((k) => `<span class="kpi-chip">${esc(k)}</span>`).join('')}
          </div>
          <span class="flagship-cta">${p.id === 'tvc-gimbal' ? 'Open 1-DOF Lab & Telemetry ↗' : 'Inspect Full Case Study ↗'}</span>
        </div>
      </button>`;
    }).join('');

    grid.querySelectorAll('.flagship-card').forEach((card) => {
      card.addEventListener('click', () => openProjectModal(card.dataset.id));
      if (!prefersReducedMotion && window.matchMedia('(pointer:fine)').matches) {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      }
    });
  }

  // =========================================================================
  // BESPOKE BLUEPRINT SVG COVERS FOR CAD/WORKBENCH-ONLY PACKAGES
  // =========================================================================
  function blueprintSVG(bp) {
    const k = bp.kind;
    let schematic = '';
    if (k === 'crank-arm') {
      schematic = `
        <path d="M90 120 L255 96 A26 26 0 1 1 255 148 L90 124 A34 34 0 1 1 90 120 Z" fill="rgba(92,168,255,0.16)" stroke="#7bb9ff" stroke-width="2"/>
        <path d="M90 88 A34 34 0 0 0 90 156 L262 146 A24 24 0 0 0 262 98 Z" fill="none" stroke="#eef2f6" stroke-width="1.8"/>
        <circle cx="94" cy="122" r="18" fill="#0d1e33" stroke="#7bb9ff" stroke-width="1.8"/>
        <circle cx="94" cy="122" r="10" fill="none" stroke="#f28c38" stroke-dasharray="3 2" stroke-width="1.2"/>
        <circle cx="264" cy="122" r="11" fill="#0d1e33" stroke="#7bb9ff" stroke-width="1.8"/>
        <line x1="50" y1="122" x2="310" y2="122" stroke="#5ca8ff" stroke-dasharray="8 4 2 4" stroke-opacity="0.55"/>
        <line x1="94" y1="74" x2="94" y2="170" stroke="#5ca8ff" stroke-dasharray="6 4" stroke-opacity="0.45"/>
        <line x1="264" y1="84" x2="264" y2="160" stroke="#5ca8ff" stroke-dasharray="6 4" stroke-opacity="0.45"/>
        <line x1="94" y1="166" x2="264" y2="166" stroke="#f28c38" stroke-width="1.2"/>
        <text x="179" y="162" fill="#f28c38" font-size="8.5" text-anchor="middle" font-family="JetBrains Mono,monospace">L_CRANK · 3 MAT STUDIES</text>
      `;
    } else if (k === 'cfd-suite') {
      schematic = `
        <path d="M56 76 C120 76, 150 105, 184 105 C220 105, 255 70, 326 64" fill="none" stroke="#eef2f6" stroke-width="2.2"/>
        <path d="M56 168 C120 168, 150 139, 184 139 C220 139, 255 174, 326 180" fill="none" stroke="#eef2f6" stroke-width="2.2"/>
        <path d="M56 96 C120 96, 150 112, 184 112 C220 112, 255 88, 326 84" fill="none" stroke="#5ca8ff" stroke-opacity="0.7" stroke-width="1.1"/>
        <path d="M56 122 L326 122" fill="none" stroke="#f28c38" stroke-dasharray="6 4" stroke-width="1.2"/>
        <path d="M56 148 C120 148, 150 132, 184 132 C220 132, 255 156, 326 160" fill="none" stroke="#5ca8ff" stroke-opacity="0.7" stroke-width="1.1"/>
        <line x1="184" y1="62" x2="184" y2="184" stroke="#f28c38" stroke-dasharray="3 3" stroke-opacity="0.8"/>
        <text x="184" y="56" fill="#f28c38" font-size="8.5" text-anchor="middle" font-family="JetBrains Mono,monospace">THROAT M=1 · C-D NOZZLE</text>
      `;
    } else if (k === 'robot-arm') {
      schematic = `
        <rect x="92" y="160" width="76" height="16" rx="2" fill="rgba(92,168,255,0.2)" stroke="#eef2f6" stroke-width="1.8"/>
        <rect x="112" y="142" width="36" height="18" fill="rgba(92,168,255,0.12)" stroke="#7bb9ff" stroke-width="1.5"/>
        <line x1="130" y1="142" x2="184" y2="76" stroke="#eef2f6" stroke-width="8" stroke-linecap="round"/>
        <line x1="130" y1="142" x2="184" y2="76" stroke="#0d1e33" stroke-width="4" stroke-linecap="round"/>
        <line x1="184" y1="76" x2="262" y2="108" stroke="#eef2f6" stroke-width="6.5" stroke-linecap="round"/>
        <line x1="184" y1="76" x2="262" y2="108" stroke="#0d1e33" stroke-width="3" stroke-linecap="round"/>
        <path d="M262 108 L286 96 M262 108 L286 120" stroke="#f28c38" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="130" cy="142" r="7" fill="#0d1e33" stroke="#f28c38" stroke-width="2"/>
        <circle cx="184" cy="76" r="6" fill="#0d1e33" stroke="#7bb9ff" stroke-width="2"/>
        <circle cx="262" cy="108" r="5" fill="#0d1e33" stroke="#f28c38" stroke-width="1.8"/>
      `;
    } else if (k === 'roll-cage') {
      schematic = `
        <g stroke="#eef2f6" stroke-width="2" fill="none" stroke-linejoin="round">
          <polygon points="78,154 118,86 218,74 282,116 282,154 78,154"/>
          <line x1="118" y1="86" x2="146" y2="154"/>
          <line x1="218" y1="74" x2="210" y2="154"/>
          <line x1="118" y1="86" x2="210" y2="154" stroke="#7bb9ff" stroke-width="1.4"/>
          <line x1="218" y1="74" x2="146" y2="154" stroke="#7bb9ff" stroke-width="1.4"/>
          <line x1="218" y1="74" x2="256" y2="154" stroke="#f28c38" stroke-width="1.6"/>
          <path d="M78,154 L106,130 L276,130 L282,154" stroke="#5ca8ff" stroke-dasharray="4 3" stroke-width="1.2"/>
        </g>
        <text x="180" y="172" fill="#7bb9ff" font-size="8.5" text-anchor="middle" font-family="JetBrains Mono,monospace">TUBULAR SPACE-FRAME WELDMENT</text>
      `;
    } else {
      schematic = `
        <polygon points="104,64 196,64 196,78 160,78 160,152 196,152 196,166 104,166 104,152 140,152 140,78 104,78" fill="rgba(92,168,255,0.2)" stroke="#eef2f6" stroke-width="2"/>
        <polygon points="196,64 268,48 268,62 196,78" fill="rgba(92,168,255,0.12)" stroke="#7bb9ff" stroke-width="1.3"/>
        <line x1="196" y1="152" x2="268" y2="136" stroke="#7bb9ff" stroke-width="1.3"/>
        <line x1="196" y1="166" x2="268" y2="150" stroke="#7bb9ff" stroke-width="1.3"/>
        <line x1="268" y1="48" x2="268" y2="150" stroke="#7bb9ff" stroke-width="1.3"/>
        <line x1="150" y1="48" x2="150" y2="180" stroke="#f28c38" stroke-dasharray="5 3" stroke-width="1.1"/>
        <text x="150" y="191" fill="#f28c38" font-size="8.5" text-anchor="middle" font-family="JetBrains Mono,monospace">I_xx · STEP → ANSYS FEA</text>
      `;
    }

    return `
      <svg class="blueprint-cover" viewBox="0 0 380 238" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(bp.label)}">
        <defs>
          <pattern id="bpgrid-${esc(k)}" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(123,185,255,0.12)" stroke-width="0.6"/>
          </pattern>
        </defs>
        <rect width="380" height="238" fill="#0d1e33"/>
        <rect width="380" height="238" fill="url(#bpgrid-${esc(k)})"/>
        <rect x="10" y="10" width="360" height="218" fill="none" stroke="rgba(123,185,255,0.38)" stroke-width="1"/>
        <text x="20" y="28" fill="#7bb9ff" font-size="8.5" font-family="JetBrains Mono,monospace" letter-spacing="0.8">${esc(bp.label)}</text>
        <text x="360" y="28" fill="#f28c38" font-size="8" text-anchor="end" font-family="JetBrains Mono,monospace">CAD / CAE</text>
        <line x1="10" y1="36" x2="370" y2="36" stroke="rgba(123,185,255,0.28)" stroke-width="0.8"/>
        ${schematic}
        <line x1="10" y1="198" x2="370" y2="198" stroke="rgba(123,185,255,0.28)" stroke-width="0.8"/>
        <text x="20" y="216" fill="rgba(238,242,246,0.8)" font-size="7.6" font-family="JetBrains Mono,monospace">${esc(bp.spec1)}</text>
        <text x="190" y="216" fill="rgba(238,242,246,0.8)" font-size="7.6" text-anchor="middle" font-family="JetBrains Mono,monospace">${esc(bp.spec2)}</text>
        <text x="360" y="216" fill="#7bb9ff" font-size="7.6" text-anchor="end" font-family="JetBrains Mono,monospace">${esc(bp.spec3)}</text>
      </svg>
    `;
  }

  // =========================================================================
  // PROJECTS FILTERING & GRID
  // =========================================================================
  function renderDisciplineFilters() {
    const bar = $('#disciplineFilters');
    bar.innerHTML = DISCIPLINES.map((disc) => {
      const count = disc === 'All'
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.discipline === disc).length;
      const active = disc === activeDiscipline ? 'active' : '';
      return `<button type="button" class="filter-pill ${active}" data-disc="${esc(disc)}" role="tab" aria-selected="${active ? 'true' : 'false'}">
        <span>${esc(disc)}</span><span class="pill-count">${count}</span>
      </button>`;
    }).join('');

    bar.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDiscipline = btn.dataset.disc;
        renderDisciplineFilters();
        renderProjectsGrid();
      });
    });
  }

  function getFilteredProjects() {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchDisc = activeDiscipline === 'All' || p.discipline === activeDiscipline;
      if (!matchDisc) return false;
      if (!q) return true;
      const hay = [
        p.title, p.subtitle, p.summary, p.discipline, p.role,
        p.institution, p.highlight, ...(p.tools || []), ...(p.files || []),
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  function renderProjectsGrid() {
    const grid = $('#projectsGrid');
    const list = getFilteredProjects();
    $('#resultsCount').textContent = `Showing ${list.length} of ${PROJECTS.length} projects`;
    const isFiltered = activeDiscipline !== 'All' || searchQuery.trim().length > 0;
    $('#clearFiltersBtn').classList.toggle('hidden', !isFiltered);

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">
        <h3>No matching projects</h3>
        <p class="muted">Try clearing your search or selecting "All" disciplines.</p>
      </div>`;
      return;
    }

    grid.innerHTML = list.map((p) => {
      const imgCount = (p.images || []).length;
      const mediaHTML = p.cover
        ? `<div class="card-media ${p.coverFit === 'contain' ? 'contain-media' : ''}">
            <img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy" decoding="async">
            <span class="card-badge-float">${imgCount} visual${imgCount === 1 ? '' : 's'}</span>
          </div>`
        : `<div class="card-media">${blueprintSVG(p.blueprint)}</div>`;

      const tagsHTML = (p.tools || []).slice(0, 4).map((t) => `<span class="tag">${esc(t)}</span>`).join('');
      const more = (p.tools || []).length > 4 ? `<span class="tag">+${p.tools.length - 4}</span>` : '';

      return `<button type="button" class="project-card reveal ${p.pinned ? 'is-pinned' : ''}" data-id="${esc(p.id)}">
        <div class="card-topbar">
          <span class="card-code">${p.pinned ? '<span class="pin-inline">PIN</span>' : ''}${esc(p.code)} · ${esc(p.year)}</span>
          <span class="card-cat">${esc(p.discipline)}</span>
        </div>
        ${mediaHTML}
        <div class="card-body">
          <div class="card-highlight">${esc(p.highlight)}</div>
          <h3 class="card-title">${esc(p.title)}</h3>
          <p class="card-summary">${esc(p.summary)}</p>
          <div class="card-tags">${tagsHTML}${more}</div>
        </div>
      </button>`;
    }).join('');

    grid.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', () => openProjectModal(card.dataset.id));
    });
    observeReveals();
  }

  function initProjectControls() {
    $('#projectSearch')?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProjectsGrid();
    });
    $('#clearFiltersBtn')?.addEventListener('click', () => {
      activeDiscipline = 'All';
      searchQuery = '';
      $('#projectSearch').value = '';
      renderDisciplineFilters();
      renderProjectsGrid();
    });
  }

  // =========================================================================
  // GLOBAL VISUAL ARCHIVE
  // =========================================================================
  function initArchiveControls() {
    const sel = $('#archiveProjectSelect');
    PROJECTS.filter((p) => (p.images || []).length > 0).forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `${p.code} — ${p.title} (${p.images.length})`;
      sel.appendChild(opt);
    });

    sel.addEventListener('change', (e) => {
      activeArchiveProject = e.target.value;
      archiveLimit = 24;
      renderArchive();
    });

    $('#loadMoreArchiveBtn')?.addEventListener('click', () => {
      archiveLimit += 24;
      renderArchive();
    });

    $('#showAllArchiveBtn')?.addEventListener('click', () => {
      archiveLimit = ALL_MEDIA.length;
      renderArchive();
    });

    $('#statImageCount').textContent = String(ALL_MEDIA.length);
    $('#statImageCount').dataset.count = String(ALL_MEDIA.length);
    $('#archiveTotalInline').textContent = String(ALL_MEDIA.length);
    renderArchiveCategoryFilters();
    renderArchive();
  }

  function renderArchiveCategoryFilters() {
    const bar = $('#archiveCategoryFilters');
    bar.innerHTML = ARCHIVE_CATEGORIES.map((cat) => {
      const count = cat === 'All'
        ? ALL_MEDIA.length
        : ALL_MEDIA.filter((m) => m.category === cat).length;
      const active = cat === activeArchiveCat ? 'active' : '';
      return `<button type="button" class="filter-pill ${active}" data-cat="${esc(cat)}" role="tab" aria-selected="${active ? 'true' : 'false'}">
        <span>${esc(cat)}</span><span class="pill-count">${count}</span>
      </button>`;
    }).join('');

    bar.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeArchiveCat = btn.dataset.cat;
        archiveLimit = 24;
        renderArchiveCategoryFilters();
        renderArchive();
      });
    });
  }

  function getFilteredArchive() {
    return ALL_MEDIA.filter((m) => {
      const okCat = activeArchiveCat === 'All' || m.category === activeArchiveCat;
      const okProj = activeArchiveProject === 'all' || m.projectId === activeArchiveProject;
      return okCat && okProj;
    });
  }

  function renderArchive() {
    const list = getFilteredArchive();
    const visible = list.slice(0, archiveLimit);
    $('#archiveCount').textContent = `Showing ${visible.length} of ${list.length} visuals`;
    const grid = $('#archiveGrid');

    const DIAGRAM_CATS = new Set(['CAD & Drawings', 'Plots & Analysis', 'Schematics & P&ID']);
    grid.innerHTML = visible.map((m, idx) => `
      <button type="button" class="archive-tile" data-idx="${idx}">
        <div class="archive-thumb ${DIAGRAM_CATS.has(m.category) ? 'is-diagram' : ''}">
          <img src="${esc(m.src)}" alt="${esc(m.caption)}" loading="lazy" decoding="async">
        </div>
        <div class="archive-tile-meta">
          <span class="archive-tile-title">${esc(m.caption)}</span>
          <span class="archive-tile-sub">${esc(m.projectCode)} · ${esc(m.category)}</span>
        </div>
      </button>
    `).join('');

    grid.querySelectorAll('.archive-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        openLightbox(list, Number(tile.dataset.idx));
      });
    });

    const hasMore = visible.length < list.length;
    $('#loadMoreArchiveBtn').classList.toggle('hidden', !hasMore);
    $('#showAllArchiveBtn').classList.toggle('hidden', !hasMore);
  }

  // =========================================================================
  // TOOLKIT
  // =========================================================================
  function renderToolkit() {
    const grid = $('#toolkitGrid');
    grid.innerHTML = TOOLKIT.map((cat) => `
      <div class="tool-card">
        <div class="tool-card-head">
          <h3>${esc(cat.title)}</h3>
          <span class="mono-label muted">${esc(cat.code)}</span>
        </div>
        <ul class="tool-list">
          ${cat.items.map((it) => `<li>${esc(it)}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  }

  // =========================================================================
  // CASE STUDY MODAL
  // =========================================================================
  function openProjectModal(projectId) {
    const p = PROJECTS.find((x) => x.id === projectId);
    if (!p) return;
    currentProjectId = p.id;
    currentModalGalleryCat = 'All';

    $('#modalCode').textContent = p.code;
    $('#modalDiscipline').textContent = p.discipline;
    $('#modalYear').textContent = p.year;

    const modalBody = $('#modalBody');
    const heroHTML = p.cover
      ? `<div class="case-hero-img" id="modalHeroImgBtn">
          <img src="${esc(p.cover)}" alt="${esc(p.title)}">
          <div class="case-hero-caption">
            <span>${esc(p.images[0]?.caption || p.title)}</span>
            <span>Click to inspect full resolution ↗</span>
          </div>
        </div>`
      : `<div class="case-hero-img" style="cursor:default;background:#0d1e33;">
          ${blueprintSVG(p.blueprint)}
        </div>
        <div class="blueprint-note">
          <strong>CAD / Simulation Repository Package:</strong> This project folder contains native engineering files
          (${esc((p.files || []).slice(0, 3).join(', '))}) rather than exported PNG screenshots. Open them in SolidWorks or ANSYS Workbench to inspect 3D geometry, mesh, and solver results.
        </div>`;

    const metricsHTML = (p.metrics || []).length
      ? `<div class="metrics-grid">
          ${p.metrics.map((m) => `<div class="metric-box"><span class="m-val">${esc(m.value)}</span><span class="m-lbl">${esc(m.label)}</span></div>`).join('')}
        </div>`
      : '';

    const tradeoffsHTML = (p.tradeoffs || []).length
      ? `<div class="case-section">
          <h3>Key Engineering Trade-offs</h3>
          <div class="tradeoff-grid">
            ${p.tradeoffs.map((tr) => `<div class="tradeoff-card"><strong>${esc(tr.title)}</strong><p>${esc(tr.detail)}</p></div>`).join('')}
          </div>
        </div>`
      : '';

    const eqHTML = (p.equations || []).length
      ? `<div class="case-section">
          <h3>Governing Equations &amp; Models</h3>
          <div class="eq-grid">
            ${p.equations.map((eq) => `<div class="eq-card"><div class="eq-name">${esc(eq.name)}</div><div class="eq-formula">${esc(eq.formula)}</div></div>`).join('')}
          </div>
        </div>`
      : '';

    const tablesHTML = (p.tables || []).map((tb) => `
      <div class="case-section">
        <h3>${esc(tb.title)}</h3>
        <div class="table-scroll">
          <table class="spec-table">
            <thead><tr>${tb.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>
              ${tb.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `).join('');

    const gallerySectionHTML = (p.images || []).length
      ? `<div class="case-section">
          <h3>Project Visual Gallery <span>${p.images.length} file${p.images.length === 1 ? '' : 's'}</span></h3>
          <div class="filter-bar" id="modalGalleryFilters"></div>
          <div class="modal-gallery-grid" id="modalGalleryGrid"></div>
        </div>`
      : '';

    const downloadsHTML = (p.downloads || []).length
      ? `<div class="case-section">
          <h3>Downloadable Project Files <span>${p.downloads.length} files</span></h3>
          <div class="downloads-grid">
            ${p.downloads.map((d) => `<a class="download-chip" href="${esc(d.href)}" download>
              <span class="dl-name">↓ ${esc(d.label)}</span>
              <span class="dl-meta">${esc(d.meta)}</span>
            </a>`).join('')}
          </div>
        </div>`
      : '';

    modalBody.innerHTML = `
      <div class="case-header">
        <h2 class="case-title" id="modalTitle">${esc(p.title)}</h2>
        <p class="case-subtitle">${esc(p.subtitle)}</p>
        <div class="case-meta-grid">
          <div class="case-meta-item"><span>Role</span><strong>${esc(p.role)}</strong></div>
          <div class="case-meta-item"><span>Institution / Context</span><strong>${esc(p.institution)}</strong></div>
          <div class="case-meta-item"><span>Team</span><strong>${esc(p.team)}</strong></div>
          <div class="case-meta-item"><span>Repository</span><strong><a href="${esc(PROFILE.github)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">github.com/sananazeem ↗</a></strong></div>
        </div>
      </div>

      ${heroHTML}
      ${metricsHTML}
      ${p.id === 'tvc-gimbal' ? renderTvcLabHTML() : ''}
      ${tradeoffsHTML}

      <div class="case-section">
        <h3>Executive Overview</h3>
        <p>${esc(p.overview)}</p>
      </div>

      <div class="case-section">
        <h3>Engineering Methodology &amp; Key Findings</h3>
        <ul class="case-bullets">
          ${(p.methodology || []).map((b) => `<li>${esc(b)}</li>`).join('')}
        </ul>
      </div>

      ${eqHTML}
      ${tablesHTML}
      ${gallerySectionHTML}
      ${downloadsHTML}

      <div class="case-section">
        <h3>Tools &amp; Standards</h3>
        <div class="files-list">
          ${(p.tools || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
        </div>
      </div>

      <div class="case-section">
        <h3>Source Folder Manifest</h3>
        <div class="files-list">
          ${(p.files || []).map((f) => `<span class="file-chip">${esc(f)}</span>`).join('')}
        </div>
      </div>
    `;

    // Wire hero image click
    if (p.cover && (p.images || []).length) {
      $('#modalHeroImgBtn')?.addEventListener('click', () => {
        const items = p.images.map((im) => ({
          ...im, projectId: p.id, projectCode: p.code, projectTitle: p.title,
        }));
        openLightbox(items, 0);
      });
      renderModalGallery(p);
    }

    if (p.id === 'tvc-gimbal') {
      initTvcLab();
    }

    const modal = $('#projectModal');
    modal.classList.remove('hidden');
    modal.scrollTop = 0;
    document.body.classList.add('modal-open');
    history.replaceState(null, '', `#project/${p.id}`);
  }

  function renderModalGallery(p) {
    const imgs = p.images || [];
    const cats = ['All', ...new Set(imgs.map((i) => i.category))];
    const fbar = $('#modalGalleryFilters');
    const grid = $('#modalGalleryGrid');
    if (!fbar || !grid) return;

    if (cats.length > 2) {
      fbar.classList.remove('hidden');
      fbar.innerHTML = cats.map((c) => {
        const cnt = c === 'All' ? imgs.length : imgs.filter((x) => x.category === c).length;
        return `<button type="button" class="filter-pill ${c === currentModalGalleryCat ? 'active' : ''}" data-mc="${esc(c)}">${esc(c)} <span class="pill-count">${cnt}</span></button>`;
      }).join('');
      fbar.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentModalGalleryCat = btn.dataset.mc;
          renderModalGallery(p);
        });
      });
    } else {
      fbar.classList.add('hidden');
    }

    const filtered = currentModalGalleryCat === 'All'
      ? imgs
      : imgs.filter((x) => x.category === currentModalGalleryCat);

    const lbSet = filtered.map((im) => ({
      ...im, projectId: p.id, projectCode: p.code, projectTitle: p.title,
    }));

    grid.innerHTML = filtered.map((im, idx) => `
      <button type="button" class="modal-gallery-item" data-idx="${idx}">
        <div class="thumb-box">
          <img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" decoding="async">
        </div>
        <div class="g-cap">
          ${esc(im.caption)}
          <span class="g-tag">${esc(im.category)}</span>
        </div>
      </button>
    `).join('');

    grid.querySelectorAll('.modal-gallery-item').forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(lbSet, Number(btn.dataset.idx)));
    });
  }

  // =========================================================================
  // INTERACTIVE 1-DOF GIMBAL LAB & REAL BENCH TELEMETRY CHART
  // =========================================================================
  let tvcSimAnim = null;

  function renderTvcLabHTML() {
    if (!TVC_TELEMETRY.runs?.length) return '';
    return `
      <div class="tvc-lab" id="tvcLab">
        <div class="tvc-panel">
          <div class="tvc-panel-head">
            <span class="tvc-panel-title">Interactive 1-DOF Gimbal Simulator</span>
            <button type="button" class="tvc-toggle-btn active" id="tvcAutoBtn">Auto-Stabilize</button>
          </div>
          <div class="tvc-svg-stage">
            <svg viewBox="0 0 320 230" id="tvcRigSvg" aria-label="Interactive 1-DOF Gimbal Thrust Vectoring Diagram">
              <defs>
                <pattern id="tvcgrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(92,168,255,0.10)" stroke-width="0.6"/>
                </pattern>
                <marker id="thrustArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#f28c38"/>
                </marker>
              </defs>
              <rect width="320" height="230" fill="url(#tvcgrid)"/>
              <line x1="160" y1="16" x2="160" y2="214" stroke="rgba(238,242,246,0.22)" stroke-dasharray="5 4" stroke-width="1"/>
              <text x="166" y="28" fill="rgba(238,242,246,0.55)" font-size="8" font-family="JetBrains Mono,monospace">VERTICAL REF (θ = 0°)</text>
              <!-- Pivot mount -->
              <rect x="132" y="18" width="56" height="8" rx="2" fill="#2b3a4f" stroke="#5ca8ff" stroke-width="1"/>
              <g id="tvcBodyGroup" transform="rotate(12 160 72)">
                <!-- Airframe tube -->
                <rect x="142" y="42" width="36" height="106" rx="5" fill="#182638" stroke="#7bb9ff" stroke-width="1.8"/>
                <rect x="147" y="54" width="26" height="16" rx="2" fill="#0d4f82" stroke="#5ca8ff" stroke-width="1"/>
                <text x="160" y="65" fill="#eef2f6" font-size="6.8" text-anchor="middle" font-family="JetBrains Mono,monospace">IMU/PID</text>
                <!-- Gimbal pivot ring -->
                <circle cx="160" cy="148" r="10" fill="#0d1624" stroke="#f28c38" stroke-width="1.8"/>
                <g id="tvcNozzleGroup" transform="rotate(-7.2 160 148)">
                  <!-- Ducted thruster shroud -->
                  <path d="M144 150 L176 150 L171 174 L149 174 Z" fill="#223247" stroke="#eef2f6" stroke-width="1.5"/>
                  <line x1="160" y1="174" x2="160" y2="212" stroke="#f28c38" stroke-width="3" marker-end="url(#thrustArrow)"/>
                </g>
              </g>
              <circle cx="160" cy="72" r="5" fill="#0d1624" stroke="#5ca8ff" stroke-width="2"/>
            </svg>
          </div>
          <div class="tvc-controls">
            <div class="tvc-slider-wrap">
              <label for="tvcTiltSlider"><span>Body Tilt Disturbance (θ)</span><span id="tvcTiltVal">+12.0°</span></label>
              <input type="range" id="tvcTiltSlider" min="-25" max="25" step="0.5" value="12">
            </div>
          </div>
          <div class="tvc-readouts">
            <div class="tvc-ro"><span class="tvc-ro-val" id="tvcRoTheta">+12.0°</span><span class="tvc-ro-lbl">Tilt θ</span></div>
            <div class="tvc-ro"><span class="tvc-ro-val" id="tvcRoDelta">-7.2°</span><span class="tvc-ro-lbl">Gimbal δ</span></div>
            <div class="tvc-ro"><span class="tvc-ro-val" id="tvcRoServo">82.8°</span><span class="tvc-ro-lbl">Servo Pos</span></div>
          </div>
        </div>

        <div class="tvc-panel">
          <div class="tvc-panel-head">
            <span class="tvc-panel-title">Measured Bench Telemetry (θ vs Time)</span>
            <div class="tvc-run-toggles" id="tvcRunToggles">
              <button type="button" class="tvc-toggle-btn active" data-mode="both">Both</button>
              <button type="button" class="tvc-toggle-btn" data-mode="dec23">Dec 23</button>
              <button type="button" class="tvc-toggle-btn" data-mode="first">Initial</button>
            </div>
          </div>
          <div class="tvc-chart-box">
            <svg viewBox="0 0 460 220" id="tvcChartSvg" aria-label="Measured PID tilt angle comparison chart"></svg>
            <div class="tvc-tooltip hidden" id="tvcTooltip"></div>
          </div>
          <div class="tvc-legend">
            <span class="tvc-legend-item"><span class="tvc-swatch" style="background:#5ca8ff;"></span>Dec 23 · 1750 μs (RMS 8.31°, sat 1.7%)</span>
            <span class="tvc-legend-item"><span class="tvc-swatch" style="background:#f28c38;"></span>Initial · 1900 μs (RMS 12.75°, sat 65.3%)</span>
          </div>
        </div>
      </div>
    `;
  }

  function initTvcLab() {
    cancelAnimationFrame(tvcSimAnim);
    const slider = $('#tvcTiltSlider');
    const bodyG = $('#tvcBodyGroup');
    const nozG = $('#tvcNozzleGroup');
    const autoBtn = $('#tvcAutoBtn');
    if (!slider || !bodyG || !nozG) return;

    const Kp = 0.60;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    function updateRig(theta, deltaOverride) {
      const delta = deltaOverride !== undefined ? deltaOverride : clamp(-Kp * theta, -20, 20);
      const servo = 90 + delta;
      bodyG.setAttribute('transform', `rotate(${theta.toFixed(2)} 160 72)`);
      nozG.setAttribute('transform', `rotate(${delta.toFixed(2)} 160 148)`);
      const fmt = (n) => `${n >= 0 ? '+' : ''}${n.toFixed(1)}°`;
      $('#tvcTiltVal').textContent = fmt(theta);
      $('#tvcRoTheta').textContent = fmt(theta);
      $('#tvcRoDelta').textContent = fmt(delta);
      $('#tvcRoServo').textContent = `${servo.toFixed(1)}°`;
    }

    slider.addEventListener('input', () => {
      cancelAnimationFrame(tvcSimAnim);
      updateRig(Number(slider.value));
    });

    autoBtn?.addEventListener('click', () => {
      cancelAnimationFrame(tvcSimAnim);
      let theta = Number(slider.value);
      if (Math.abs(theta) < 1.5) theta = 18;
      let omega = 0;
      const dt = 0.02;
      const step = () => {
        const u = clamp(-Kp * theta - 0.40 * omega, -20, 20);
        const alpha = 14.5 * u - 3.2 * theta - 1.15 * omega;
        omega += alpha * dt;
        theta += omega * dt;
        slider.value = clamp(theta, -25, 25).toFixed(1);
        updateRig(theta, u);
        if (Math.abs(theta) > 0.15 || Math.abs(omega) > 0.25) {
          tvcSimAnim = requestAnimationFrame(step);
        } else {
          updateRig(0, 0);
          slider.value = '0';
        }
      };
      tvcSimAnim = requestAnimationFrame(step);
    });

    updateRig(Number(slider.value));

    // Draw interactive telemetry chart
    const svg = $('#tvcChartSvg');
    const tip = $('#tvcTooltip');
    const runs = TVC_TELEMETRY.runs || [];
    if (!svg || !runs.length) return;

    const W = 460, H = 220, PL = 38, PR = 14, PT = 14, PB = 28;
    const cw = W - PL - PR;
    const ch = H - PT - PB;
    const maxT = Math.max(...runs.flatMap((r) => r.points.map((p) => p.t)), 60);
    const minY = -28, maxY = 18;
    const sx = (t) => PL + (t / maxT) * cw;
    const sy = (a) => PT + ((maxY - a) / (maxY - minY)) * ch;

    function renderChart(mode) {
      let html = '';
      // Grid lines
      [-20, -10, 0, 10].forEach((yVal) => {
        const y = sy(yVal);
        html += `<line x1="${PL}" y1="${y}" x2="${W - PR}" y2="${y}" stroke="${yVal === 0 ? 'rgba(238,242,246,0.42)' : 'rgba(92,168,255,0.14)'}" stroke-dasharray="${yVal === 0 ? '4 3' : ''}" stroke-width="1"/>`;
        html += `<text x="${PL - 6}" y="${y + 3}" fill="#8494a7" font-size="8" text-anchor="end" font-family="JetBrains Mono,monospace">${yVal}°</text>`;
      });
      [0, 15, 30, 45, 60].forEach((tVal) => {
        const x = sx(tVal);
        html += `<line x1="${x}" y1="${PT}" x2="${x}" y2="${H - PB}" stroke="rgba(92,168,255,0.1)" stroke-width="1"/>`;
        html += `<text x="${x}" y="${H - 10}" fill="#8494a7" font-size="8" text-anchor="middle" font-family="JetBrains Mono,monospace">${tVal}s</text>`;
      });

      runs.forEach((run) => {
        if (mode !== 'both' && mode !== run.id) return;
        const color = run.id === 'dec23' ? '#5ca8ff' : '#f28c38';
        const d = run.points.map((pt, i) => `${i === 0 ? 'M' : 'L'}${sx(pt.t).toFixed(1)},${sy(pt.ang).toFixed(1)}`).join(' ');
        html += `<path d="${d}" fill="none" stroke="${color}" stroke-width="1.9" stroke-linejoin="round" opacity="${mode === 'both' && run.id === 'first' ? '0.88' : '1'}"/>`;
      });

      html += `<line id="tvcCrosshair" x1="0" y1="${PT}" x2="0" y2="${H - PB}" stroke="rgba(255,255,255,0.35)" stroke-dasharray="3 2" visibility="hidden"/>`;
      svg.innerHTML = html;
    }

    let chartMode = 'both';
    renderChart(chartMode);

    $('#tvcRunToggles')?.querySelectorAll('.tvc-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('#tvcRunToggles').querySelectorAll('.tvc-toggle-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        chartMode = btn.dataset.mode;
        renderChart(chartMode);
      });
    });

    svg.addEventListener('mousemove', (e) => {
      const rect = svg.getBoundingClientRect();
      const xSvg = ((e.clientX - rect.left) / rect.width) * W;
      const t = clamp(((xSvg - PL) / cw) * maxT, 0, maxT);
      const chLine = $('#tvcCrosshair');
      if (chLine) {
        chLine.setAttribute('x1', sx(t).toFixed(1));
        chLine.setAttribute('x2', sx(t).toFixed(1));
        chLine.setAttribute('visibility', 'visible');
      }
      const lines = [`t = ${t.toFixed(1)} s`];
      runs.forEach((run) => {
        if (chartMode !== 'both' && chartMode !== run.id) return;
        const closest = run.points.reduce((best, p) => Math.abs(p.t - t) < Math.abs(best.t - t) ? p : best, run.points[0]);
        if (closest && Math.abs(closest.t - t) < 3.0) {
          lines.push(`${run.id === 'dec23' ? 'Dec 23' : 'Initial'}: θ=${closest.ang.toFixed(1)}° | u=${closest.u.toFixed(1)}°`);
        }
      });
      tip.innerHTML = lines.join('<br>');
      tip.classList.remove('hidden');
    });
    svg.addEventListener('mouseleave', () => {
      const chLine = $('#tvcCrosshair');
      if (chLine) chLine.setAttribute('visibility', 'hidden');
      tip.classList.add('hidden');
    });
  }

  function closeProjectModal() {
    cancelAnimationFrame(tvcSimAnim);
    $('#projectModal').classList.add('hidden');
    document.body.classList.remove('modal-open');
    currentProjectId = null;
    if (location.hash.startsWith('#project/')) {
      history.replaceState(null, '', '#projects');
    }
  }

  function stepProject(dir) {
    if (!currentProjectId) return;
    const idx = PROJECTS.findIndex((x) => x.id === currentProjectId);
    const next = PROJECTS[(idx + dir + PROJECTS.length) % PROJECTS.length];
    if (next) openProjectModal(next.id);
  }

  function initModal() {
    $('#closeModalBtn')?.addEventListener('click', closeProjectModal);
    $('#prevProjectBtn')?.addEventListener('click', () => stepProject(-1));
    $('#nextProjectBtn')?.addEventListener('click', () => stepProject(1));
    $('#projectModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'projectModal') closeProjectModal();
    });
  }

  // =========================================================================
  // LIGHTBOX
  // =========================================================================
  function openLightbox(items, idx) {
    if (!items || !items.length) return;
    lbItems = items;
    lbIndex = (idx + items.length) % items.length;
    lbZoomed = false;
    updateLightbox();
    $('#lightbox').classList.remove('hidden');
    document.body.classList.add('modal-open');
  }

  function updateLightbox() {
    const it = lbItems[lbIndex];
    if (!it) return;
    const img = $('#lightboxImg');
    img.classList.toggle('zoomed', lbZoomed);
    img.src = it.src;
    img.alt = it.caption || '';
    $('#lightboxCounter').textContent = `${lbIndex + 1} / ${lbItems.length}`;
    $('#lightboxProject').textContent = it.projectTitle ? `${it.projectCode} · ${it.projectTitle}` : '';
    $('#lightboxCaptionText').textContent = it.caption || '';
    $('#lightboxTag').textContent = it.category || '';
    $('#lbZoomBtn').textContent = lbZoomed ? 'Reset Zoom' : 'Zoom';
    $('#lbOpenProjectBtn').classList.toggle('hidden', !it.projectId || it.projectId === currentProjectId);
  }

  function closeLightbox() {
    $('#lightbox').classList.add('hidden');
    lbZoomed = false;
    if (!currentProjectId) {
      document.body.classList.remove('modal-open');
    }
  }

  function initLightbox() {
    $('#lbCloseBtn')?.addEventListener('click', closeLightbox);
    $('#lbPrevBtn')?.addEventListener('click', () => {
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      lbZoomed = false;
      updateLightbox();
    });
    $('#lbNextBtn')?.addEventListener('click', () => {
      lbIndex = (lbIndex + 1) % lbItems.length;
      lbZoomed = false;
      updateLightbox();
    });
    const toggleZoom = () => {
      lbZoomed = !lbZoomed;
      updateLightbox();
    };
    $('#lbZoomBtn')?.addEventListener('click', toggleZoom);
    $('#lightboxImg')?.addEventListener('click', toggleZoom);
    $('#lbOpenProjectBtn')?.addEventListener('click', () => {
      const pid = lbItems[lbIndex]?.projectId;
      closeLightbox();
      if (pid) openProjectModal(pid);
    });
    $('#lightbox')?.addEventListener('click', (e) => {
      if (e.target.id === 'lightbox' || e.target.id === 'lightboxStage') closeLightbox();
    });
  }

  // Global keyboard shortcuts
  function initKeyboard() {
    document.addEventListener('keydown', (e) => {
      const lbOpen = !$('#lightbox').classList.contains('hidden');
      const modalOpen = !$('#projectModal').classList.contains('hidden');
      if (lbOpen) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') $('#lbPrevBtn').click();
        else if (e.key === 'ArrowRight') $('#lbNextBtn').click();
        return;
      }
      if (modalOpen) {
        if (e.key === 'Escape') closeProjectModal();
        else if (e.key === 'ArrowLeft') stepProject(-1);
        else if (e.key === 'ArrowRight') stepProject(1);
      }
    });
  }

  // =========================================================================
  // CONTACT COPY & MAILTO DRAFT
  // =========================================================================
  function initContact() {
    // Wire CV & LinkedIn hooks safely (no fabricated URLs)
    const cvBtn = $('#heroCvBtn');
    if (cvBtn) {
      if (CV_URL) {
        cvBtn.href = CV_URL;
      } else {
        cvBtn.removeAttribute('download');
        cvBtn.addEventListener('click', (e) => {
          e.preventDefault();
          showToast('CV PDF path not yet configured — set CV_URL in app.js');
        });
      }
    }
    const liBtn = $('#linkedinLink');
    if (liBtn) {
      if (LINKEDIN_URL) {
        liBtn.href = LINKEDIN_URL;
      } else {
        liBtn.addEventListener('click', (e) => {
          e.preventDefault();
          showToast('LinkedIn URL not yet configured — set LINKEDIN_URL in app.js');
        });
      }
    }

    // Phone click-to-reveal (reduces bot scraping)
    const revealBtn = $('#revealPhoneBtn');
    if (revealBtn) {
      revealBtn.addEventListener('click', () => {
        const masked = $('#phoneMasked');
        const num = ['+92', '325', '1519191'].join(' ');
        if (masked) masked.textContent = num;
        revealBtn.textContent = 'Copy Number';
        revealBtn.onclick = async () => {
          try { await navigator.clipboard.writeText('+923251519191'); } catch {}
          showToast('Copied: +923251519191');
        };
      });
    }

    // Auto-match video frame orientation once metadata loads
    $$('.video-frame video').forEach((vid) => {
      vid.addEventListener('loadedmetadata', () => {
        const frame = vid.closest('.video-frame');
        if (!frame || !vid.videoWidth || !vid.videoHeight) return;
        const portrait = vid.videoHeight > vid.videoWidth;
        frame.classList.toggle('is-portrait', portrait);
        frame.classList.toggle('is-landscape', !portrait);
      });
    });

    $$('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(val);
          showToast(`Copied: ${val}`);
        } catch {
          const ta = document.createElement('textarea');
          ta.value = val;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          showToast(`Copied: ${val}`);
        }
      });
    });

    $('#emailDraftForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const to = $('#draftRecipient').value;
      const subject = encodeURIComponent($('#draftSubject').value.trim());
      const body = encodeURIComponent($('#draftBody').value.trim());
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      showToast(`Opening email client to ${to}`);
    });
  }

  // Deep link handler
  function checkInitialHash() {
    const h = location.hash;
    if (h && h.startsWith('#project/')) {
      const pid = h.slice('#project/'.length);
      if (PROJECTS.some((p) => p.id === pid)) {
        openProjectModal(pid);
      }
    }
  }

  // Boot
  initTheme();
  initNav();
  initShowcase();
  initCounters();
  renderVisualMarquee();
  renderFlagshipSpotlight();
  renderDisciplineFilters();
  renderProjectsGrid();
  initProjectControls();
  initArchiveControls();
  renderToolkit();
  observeReveals();
  initModal();
  initLightbox();
  initKeyboard();
  initContact();
  checkInitialHash();
})();
