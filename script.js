/**
 * Akash Sen — Editorial Monolith Portfolio
 * Vanilla ES6+, zero dependencies, keyboard & reduced-motion accessible.
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const LINKEDIN_URL = 'https://www.linkedin.com/in/akash-sen-9b0124389';
  const GITHUB_URL = 'https://github.com/akashsen0555-code';

  /* ------------------------------------------------------------------------
     1. Verified Project Case Studies
     ------------------------------------------------------------------------ */
  const PROJECT_ORDER = ['obsidian', 'nexora', 'brainmax', 'lamp'];

  const PROJECTS = {
    obsidian: {
      index: '01',
      tag: 'FLAGSHIP · MIT LICENSE',
      title: 'OBSIDIAN',
      sub: 'Digital Commerce Engine & Editorial Showcase',
      desc: 'Full-stack Next.js 16 commerce architecture uniting an editorial front-of-house showcase with a single-screen glassmorphic merchant command center (/dashboard) and instant buyer storefronts (/store/[slug]).',
      highlights: [
        'Viewport-optimized merchant command center with pure SVG sales area charts and multi-timeframe views (D/W/M/Y).',
        'Order lifecycle state toggling (Pending, Processing, Completed, Shipped) and low-stock restock controls.',
        'Dynamic buyer storefronts (/store/[slug]) featuring side-drawer cart, totals, and checkout receipt flow.',
        'Kinetic pointer interactions, Lenis inertial scrolling, Three.js / React Three Fiber, Framer Motion, and GSAP.'
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript 5', 'Tailwind CSS v4', 'Three.js', 'Framer Motion', 'GSAP', 'Lenis'],
      note: 'Hosted at akashsen0555-code/OBSIDIAN alongside collaborative team development. Live deployment verified at obsidian-alpha-wheat.vercel.app.',
      liveUrl: 'https://obsidian-alpha-wheat.vercel.app/',
      repoUrl: 'https://github.com/akashsen0555-code/OBSIDIAN',
      repoLabel: 'GitHub Repo ↗'
    },
    nexora: {
      index: '02',
      tag: 'SMART INDIA HACKATHON · TEAM',
      title: 'NEXORA',
      sub: 'Cognitive Threat Intelligence & Sentiment Telemetry',
      desc: 'Built as a Smart India Hackathon (SIH) team prototype for monitoring cross-platform social signals in real time—featuring multi-platform analytics dashboards, live stream feeds, sentiment polarity tracking, trend forecasting, and network topology visualization.',
      highlights: [
        'Unified workstation views designed across 6 social platforms with live telemetry visuals.',
        'Dedicated modules for live stream, sentiment polarity, viral trend forecasting, audience demographics, and network graphs.',
        'React 19 + Vite frontend built with Recharts, React Router, Axios, and Tailwind CSS.',
        'Structured for crisp real-time situational awareness inside a futuristic dark operations HUD.'
      ],
      stack: ['React 19', 'Vite', 'JavaScript', 'Tailwind CSS', 'Recharts', 'React Router', 'Axios'],
      note: 'Repository hosted under teammate lycants06r/NEXORA (live app deployed on Vercel). Listed accurately as an SIH prototype without unverified award claims.',
      liveUrl: 'https://social-media-analytics-nexora.vercel.app',
      repoUrl: 'https://github.com/lycants06r/NEXORA',
      repoLabel: 'Team Repo ↗'
    },
    brainmax: {
      index: '03',
      tag: 'AI RESEARCH · DIRECT COMMITS',
      title: 'BRAINMAX',
      sub: 'Source-Grounded AI Research Platform',
      desc: 'An AI research workspace anchored in uploaded documents—combining interactive notebooks, D3 knowledge graphs, source previews, and citation-tracked Q&A.',
      highlights: [
        'Direct commit: Integrated the Hand-Drawn design system across BrainMax.',
        'Direct commit: Resolved 404 errors on dynamic notebook routes by auto-initializing notebooks on the fly.',
        'Full-stack Next.js 16 + TypeScript architecture using Drizzle ORM, PostgreSQL, and D3.js.',
        'Supports multi-provider AI tooling (OpenAI, Groq, Gemini) for source-grounded analysis.'
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Drizzle ORM', 'PostgreSQL', 'D3.js'],
      note: 'Contains verified commits authored directly by akashsen0555-code (fork of lycants06r/BRAINMAX).',
      liveUrl: 'https://brainmax-seven.vercel.app',
      repoUrl: 'https://github.com/akashsen0555-code/BRAINMAX',
      repoLabel: 'GitHub Repo ↗'
    },
    lamp: {
      index: '04',
      tag: 'PERSONAL UI · ★ 3 STARS',
      title: 'Cute Lamp Login',
      sub: 'Pull-Cord Interactive Authentication Interface',
      desc: 'A playful frontend experiment turning an everyday login form into a tactile micro-interaction powered entirely by reactive CSS custom properties and lightweight JavaScript.',
      highlights: [
        'Interactive pull-cord lamp lighting state controlled cleanly with CSS variables.',
        'Zero external framework overhead—semantic HTML5, CSS3, and vanilla JavaScript.',
        'Try pulling the interactive lamp cord directly in the portfolio plate!'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'CSS Variables'],
      note: 'Published under akashsen0555-code/cute-lamp-login-page with 3 stars on GitHub.',
      liveUrl: null,
      repoUrl: 'https://github.com/akashsen0555-code/cute-lamp-login-page',
      repoLabel: 'GitHub Repo ↗'
    }
  };

  /* ------------------------------------------------------------------------
     2. Helpers: Escape, Toast, Clipboard
     ------------------------------------------------------------------------ */
  const esc = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const toastRegion = document.getElementById('toast-region');
  const toast = (msg) => {
    if (!toastRegion) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastRegion.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      window.setTimeout(() => el.remove(), 260);
    }, 3000);
  };

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      ta.remove();
      return ok;
    }
  };

  /* ------------------------------------------------------------------------
     3. Snappy Shutter Curtain Intro
     ------------------------------------------------------------------------ */
  const curtain = document.getElementById('intro-curtain');
  const counter = document.getElementById('intro-counter');

  if (prefersReducedMotion || !curtain) {
    document.body.classList.remove('is-loading');
    if (curtain) curtain.remove();
  } else {
    let val = 0;
    const step = () => {
      val = Math.min(100, val + Math.floor(Math.random() * 19 + 14));
      if (counter) counter.textContent = String(val).padStart(2, '0');
      if (val < 100) {
        window.setTimeout(step, 46);
      } else {
        window.setTimeout(() => {
          curtain.classList.add('is-done');
          document.body.classList.remove('is-loading');
          window.setTimeout(() => curtain.remove(), 800);
        }, 120);
      }
    };
    step();
  }

  /* ------------------------------------------------------------------------
     4. Live IST Clock (West Bengal / India)
     ------------------------------------------------------------------------ */
  const clockEl = document.getElementById('ist-clock');
  if (clockEl) {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    const tickClock = () => {
      clockEl.textContent = `${formatter.format(new Date())} IST`;
    };
    tickClock();
    window.setInterval(tickClock, 1000);
  }

  /* ------------------------------------------------------------------------
     5. Precision Cursor & Magnetic Elements (Desktop)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && isFinePointer) {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    const label = document.getElementById('cursor-label');

    if (dot && ring && label) {
      document.body.classList.add('has-custom-cursor');
      let mx = -100, my = -100, rx = -100, ry = -100;

      window.addEventListener(
        'pointermove',
        (e) => {
          mx = e.clientX;
          my = e.clientY;
          dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        },
        { passive: true }
      );

      const loop = () => {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        window.requestAnimationFrame(loop);
      };
      loop();

      document.addEventListener('pointerover', (e) => {
        const target = e.target.closest('[data-cursor]');
        if (target) {
          label.textContent = target.dataset.cursor;
          ring.classList.add('is-active');
          dot.classList.add('is-hidden');
        }
      });

      document.addEventListener('pointerout', (e) => {
        const target = e.target.closest('[data-cursor]');
        if (target) {
          ring.classList.remove('is-active');
          dot.classList.remove('is-hidden');
        }
      });
    }

    // Magnetic Pull on primary pills
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });

    // Subtle 3D Tilt on Portrait & Education Monolith
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Topbar Scroll, Progress Rail & Scroll Spy
     ------------------------------------------------------------------------ */
  const topbar = document.getElementById('topbar');
  const railFill = document.getElementById('scroll-rail-fill');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  let scrollQueued = false;
  const onScroll = () => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (topbar) topbar.classList.toggle('scrolled', y > 24);
    if (railFill) railFill.style.width = `${h > 0 ? Math.min(100, (y / h) * 100) : 0}%`;

    const probe = y + 160;
    let active = '';
    for (const sec of sections) {
      if (probe >= sec.offsetTop && probe < sec.offsetTop + sec.offsetHeight) {
        active = `#${sec.id}`;
        break;
      }
    }
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === active));
    scrollQueued = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollQueued) {
        window.requestAnimationFrame(onScroll);
        scrollQueued = true;
      }
    },
    { passive: true }
  );
  onScroll();

  /* ------------------------------------------------------------------------
     7. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('menu-btn');
  const nav = document.getElementById('primary-nav');

  const closeNav = () => {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
    document.body.classList.remove('overlay-open');
  };

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
      document.body.classList.toggle('overlay-open', !open);
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));
  }

  /* ------------------------------------------------------------------------
     8. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     9. Interactive Plate Micro-Demos
     ------------------------------------------------------------------------ */
  // OBSIDIAN Timeframe Switcher
  const OBS_PATHS = {
    d: {
      label: 'VIEW: DAILY',
      line: 'M0,88 C55,80 95,52 145,58 C195,64 235,28 290,34 C325,38 345,22 360,18'
    },
    w: {
      label: 'VIEW: WEEKLY',
      line: 'M0,76 C50,62 90,72 150,42 C210,16 250,44 300,26 C330,16 345,20 360,12'
    },
    m: {
      label: 'VIEW: MONTHLY',
      line: 'M0,92 C60,74 110,66 165,46 C220,26 260,38 310,18 C335,10 350,12 360,8'
    },
    y: {
      label: 'VIEW: YEARLY',
      line: 'M0,98 C65,86 125,70 185,54 C245,38 295,22 360,6'
    }
  };

  const obsLine = document.getElementById('obs-line-path');
  const obsArea = document.getElementById('obs-area-path');
  const obsLbl = document.getElementById('obs-range-label');

  document.querySelectorAll('.obs-range').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cfg = OBS_PATHS[btn.dataset.range];
      if (!cfg) return;
      document.querySelectorAll('.obs-range').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (obsLine) obsLine.setAttribute('d', cfg.line);
      if (obsArea) obsArea.setAttribute('d', `${cfg.line} L360,110 L0,110 Z`);
      if (obsLbl) obsLbl.textContent = cfg.label;
    });
  });

  // Cute Lamp Interactive Pull-Cord
  const lampStage = document.getElementById('lamp-stage');
  const lampToggle = document.getElementById('lamp-toggle');
  const lampStatus = document.getElementById('lamp-status');
  if (lampStage && lampToggle && lampStatus) {
    lampToggle.addEventListener('click', () => {
      const lit = lampStage.classList.toggle('is-lit');
      lampToggle.setAttribute('aria-pressed', String(lit));
      lampStatus.textContent = lit ? 'LIGHT: ON — CLICK CORD' : 'LIGHT: OFF — PULL TO LIT';
    });
  }

  /* ------------------------------------------------------------------------
     10. Work Filter + Plates/Index View Switcher + Hover Preview
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const viewBtns = Array.from(document.querySelectorAll('.view-btn'));
  const platesWrap = document.getElementById('work-plates');
  const indexWrap = document.getElementById('work-index');
  const filterItems = Array.from(document.querySelectorAll('[data-category]'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      filterItems.forEach((item) => {
        const cats = (item.dataset.category || '').split(' ');
        const match = f === 'all' || cats.includes(f);
        item.classList.toggle('is-hidden', !match);
        if (match) item.classList.add('is-visible');
      });
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      viewBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (platesWrap) platesWrap.hidden = view !== 'plates';
      if (indexWrap) indexWrap.hidden = view !== 'index';
    });
  });

  // Floating preview for Index Mode
  const hp = document.getElementById('hover-preview');
  const hpTag = document.getElementById('hp-tag');
  const hpTitle = document.getElementById('hp-title');
  const hpSub = document.getElementById('hp-sub');

  if (hp && isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('[data-index-preview]').forEach((row) => {
      row.addEventListener('pointerenter', () => {
        const p = PROJECTS[row.dataset.indexPreview];
        if (!p) return;
        hpTag.textContent = p.tag;
        hpTitle.textContent = p.title;
        hpSub.textContent = p.sub;
        hp.classList.add('show');
      });
      row.addEventListener('pointermove', (e) => {
        hp.style.transform = `translate3d(${e.clientX + 26}px, ${e.clientY - 40}px, 0)`;
      });
      row.addEventListener('pointerleave', () => {
        hp.classList.remove('show');
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Case Study Slide-Over Drawer
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('project-drawer');
  const drawerBody = document.getElementById('drawer-body');
  const drawerCounter = document.getElementById('drawer-counter');
  const drawerClose = document.getElementById('drawer-close');
  const drawerPrev = document.getElementById('drawer-prev');
  const drawerNext = document.getElementById('drawer-next');
  let activeKey = null;
  let prevFocus = null;

  const renderDrawer = (key) => {
    const p = PROJECTS[key];
    if (!p || !drawerBody) return;
    activeKey = key;
    if (drawerCounter) drawerCounter.textContent = `CASE ${p.index} / 0${PROJECT_ORDER.length}`;

    const liveBtn = p.liveUrl
      ? `<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-solid btn-sm">Open Live Demo ↗</a>`
      : '';

    drawerBody.innerHTML = `
      <p class="d-kicker font-mono">${esc(p.tag)}</p>
      <h2 class="d-title" id="drawer-title">${esc(p.title)}</h2>
      <p class="d-sub">${esc(p.sub)}</p>
      <p class="d-desc">${esc(p.desc)}</p>

      <h3 class="d-label font-mono">HIGHLIGHTS</h3>
      <ul class="d-list">
        ${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
      </ul>

      <h3 class="d-label font-mono">TECHNOLOGY STACK</h3>
      <ul class="plate-tags font-mono">
        ${p.stack.map((t) => `<li>${esc(t)}</li>`).join('')}
      </ul>

      <div class="d-note">${esc(p.note)}</div>

      <div class="d-actions">
        ${liveBtn}
        <a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">${esc(p.repoLabel)}</a>
      </div>
    `;
  };

  const openDrawer = (key, triggerEl) => {
    if (!drawer || !PROJECTS[key]) return;
    prevFocus = triggerEl || document.activeElement;
    renderDrawer(key);
    drawer.hidden = false;
    document.body.classList.add('overlay-open');
    if (drawerClose) drawerClose.focus();
  };

  const closeDrawer = () => {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    document.body.classList.remove('overlay-open');
    if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
  };

  const stepDrawer = (dir) => {
    if (!activeKey) return;
    const i = PROJECT_ORDER.indexOf(activeKey);
    const nextKey = PROJECT_ORDER[(i + dir + PROJECT_ORDER.length) % PROJECT_ORDER.length];
    renderDrawer(nextKey);
  };

  document.querySelectorAll('[data-open-drawer]').forEach((el) => {
    el.addEventListener('click', () => openDrawer(el.dataset.openDrawer, el));
  });

  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerPrev) drawerPrev.addEventListener('click', () => stepDrawer(-1));
  if (drawerNext) drawerNext.addEventListener('click', () => stepDrawer(1));
  if (drawer) {
    drawer.querySelectorAll('[data-close-drawer]').forEach((el) => el.addEventListener('click', closeDrawer));
  }

  /* ------------------------------------------------------------------------
     12. Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  const cmdModal = document.getElementById('cmd-palette');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  const cmdTrigger = document.getElementById('cmd-trigger');
  const heroCmdBtn = document.getElementById('hero-cmd-btn');
  let cmdIdx = 0;

  const COMMANDS = [
    { label: 'Jump to Selected Work', group: 'NAV', action: () => (location.hash = '#work') },
    { label: 'Jump to About Me', group: 'NAV', action: () => (location.hash = '#about') },
    { label: 'Jump to Skills & Stack', group: 'NAV', action: () => (location.hash = '#skills') },
    { label: 'Jump to Education & Milestones', group: 'NAV', action: () => (location.hash = '#journey') },
    { label: 'Jump to Contact', group: 'NAV', action: () => (location.hash = '#contact') },
    { label: 'Open Case Study: OBSIDIAN', group: 'WORK', action: () => openDrawer('obsidian') },
    { label: 'Open Case Study: NEXORA (SIH)', group: 'WORK', action: () => openDrawer('nexora') },
    { label: 'Open Case Study: BRAINMAX', group: 'WORK', action: () => openDrawer('brainmax') },
    { label: 'Open Case Study: Cute Lamp Login', group: 'WORK', action: () => openDrawer('lamp') },
    { label: 'Launch OBSIDIAN Live Demo ↗', group: 'LIVE', action: () => window.open('https://obsidian-alpha-wheat.vercel.app/', '_blank', 'noopener,noreferrer') },
    { label: 'Launch NEXORA Live Demo ↗', group: 'LIVE', action: () => window.open('https://social-media-analytics-nexora.vercel.app', '_blank', 'noopener,noreferrer') },
    { label: 'Launch BRAINMAX Live Demo ↗', group: 'LIVE', action: () => window.open('https://brainmax-seven.vercel.app', '_blank', 'noopener,noreferrer') },
    { label: 'Copy GitHub Profile URL', group: 'COPY', action: async () => toast((await copyText(GITHUB_URL)) ? 'GitHub URL copied.' : 'Copy failed.') },
    { label: 'Copy LinkedIn Profile URL', group: 'COPY', action: async () => toast((await copyText(LINKEDIN_URL)) ? 'LinkedIn URL copied.' : 'Copy failed.') }
  ];

  let filteredCmds = COMMANDS.slice();

  const renderCmds = () => {
    if (!cmdList) return;
    if (!filteredCmds.length) {
      cmdList.innerHTML = `<li class="cmd-item" style="justify-content:center;color:var(--ink-muted)">No matching commands</li>`;
      return;
    }
    cmdList.innerHTML = filteredCmds
      .map(
        (c, i) => `
        <li>
          <button type="button" class="cmd-item ${i === cmdIdx ? 'is-selected' : ''}" data-cmd-idx="${i}" role="option" aria-selected="${i === cmdIdx}">
            <span>${esc(c.label)}</span>
            <span class="cmd-item-group">${esc(c.group)}</span>
          </button>
        </li>`
      )
      .join('');
    cmdList.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = filteredCmds[Number(btn.dataset.cmdIdx)];
        closeCmd();
        if (item) item.action();
      });
    });
  };

  const openCmd = () => {
    if (!cmdModal) return;
    closeDrawer();
    cmdModal.hidden = false;
    document.body.classList.add('overlay-open');
    if (cmdInput) {
      cmdInput.value = '';
      filteredCmds = COMMANDS.slice();
      cmdIdx = 0;
      renderCmds();
      cmdInput.focus();
    }
  };

  const closeCmd = () => {
    if (!cmdModal || cmdModal.hidden) return;
    cmdModal.hidden = true;
    document.body.classList.remove('overlay-open');
  };

  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmd);
  if (heroCmdBtn) heroCmdBtn.addEventListener('click', openCmd);
  if (cmdModal) cmdModal.querySelectorAll('[data-close-cmd]').forEach((el) => el.addEventListener('click', closeCmd));

  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      const q = cmdInput.value.trim().toLowerCase();
      filteredCmds = COMMANDS.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(q));
      cmdIdx = 0;
      renderCmds();
    });
    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdIdx = (cmdIdx + 1) % Math.max(1, filteredCmds.length);
        renderCmds();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdIdx = (cmdIdx - 1 + Math.max(1, filteredCmds.length)) % Math.max(1, filteredCmds.length);
        renderCmds();
      } else if (e.key === 'Enter' && filteredCmds[cmdIdx]) {
        e.preventDefault();
        const item = filteredCmds[cmdIdx];
        closeCmd();
        item.action();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && !cmdModal.hidden) closeCmd();
      else openCmd();
      return;
    }
    if (e.key === 'Escape') {
      if (cmdModal && !cmdModal.hidden) closeCmd();
      else if (drawer && !drawer.hidden) closeDrawer();
      else if (nav && nav.classList.contains('open')) closeNav();
    } else if (drawer && !drawer.hidden) {
      if (e.key === 'ArrowRight') stepDrawer(1);
      if (e.key === 'ArrowLeft') stepDrawer(-1);
    }
  });

  /* ------------------------------------------------------------------------
     13. Copy Buttons, LinkedIn Note Composer & Back to Top
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ok = await copyText(btn.dataset.copy);
      toast(ok ? 'COPIED TO CLIPBOARD' : 'COPY FAILED — SELECT MANUALLY');
    });
  });

  const noteForm = document.getElementById('note-form');
  if (noteForm) {
    noteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('note-name')?.value.trim() || '';
      const topic = document.getElementById('note-topic')?.value || 'Connect';
      const message = document.getElementById('note-message')?.value.trim() || '';
      if (!name || !message) {
        toast('ENTER YOUR NAME & MESSAGE');
        return;
      }
      const formatted = `Hi Akash,\n\n[Topic: ${topic}]\n${message}\n\n— ${name}`;
      const ok = await copyText(formatted);
      toast(ok ? 'NOTE COPIED — OPENING LINKEDIN' : 'OPENING LINKEDIN');
      window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer');
      noteForm.reset();
    });
  }

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }
})();
