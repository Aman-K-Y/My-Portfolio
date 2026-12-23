/* ==========================================================================
   Aman Kumar Yadav â€” Portfolio Interactions
   - Quiet winter-evening snowfall canvas
   - Scroll-triggered reveals & active nav state
   - Skill category filtering
   - One-click email copy with toast feedback
   - Real email delivery via Web3Forms API endpoint
   ========================================================================== */

(() => {
  'use strict';

  const RECIPIENT_EMAIL = 'amankmrydv1514@gmail.com';
  const WEB3FORMS_API_URL = 'https://api.web3forms.com/submit';

  // Set current year dynamically
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------------
     1. Header Scroll State & Mobile Navigation
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 48);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('is-open', !expanded);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('is-open');
      });
    });

    document.addEventListener('click', (event) => {
      if (!navLinks.classList.contains('is-open')) return;
      if (!navLinks.contains(event.target) && !navToggle.contains(event.target)) {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('is-open');
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Cinematic Scroll Reveals (Directional, 3D Lift, Mask Wipe & Stagger)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  const inkRules = document.querySelectorAll('.ink-rule');

  if (!prefersReducedMotion) {
    // Auto-assign varied dramatic choreography per element (excluding hero)
    document.querySelectorAll('.display-heading, .section-heading').forEach((el) => {
      if (!el.closest('.hero-card')) {
        el.classList.add('reveal', 'reveal--mask');
      }
    });
    document.querySelectorAll('.editorial-split > :first-child, .contact-info, .edu-layout > :first-child').forEach((el) => {
      if (el.classList.contains('reveal')) el.classList.add('reveal--slide-l');
    });
    document.querySelectorAll('.editorial-split > :last-child, .contact-form-wrap').forEach((el) => {
      if (el.classList.contains('reveal')) el.classList.add('reveal--slide-r');
    });
    document.querySelectorAll('.strength-card, .project-card, .skill-card').forEach((el, idx) => {
      el.classList.add('reveal--3d');
      el.style.transitionDelay = `${(idx % 3) * 95}ms`;
    });
    document.querySelectorAll('.recruiter-brief, .coursework-bar').forEach((el) => {
      el.classList.add('reveal--scale');
    });
  }

  const allReveals = document.querySelectorAll('.reveal, .ink-rule');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    allReveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          // Clear stagger delay after entrance so hover feels instant
          const el = entry.target;
          if (el.classList.contains('project-card') || el.classList.contains('strength-card') || el.classList.contains('skill-card')) {
            setTimeout(() => {
              el.style.transitionDelay = '0ms';
            }, 1150);
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    revealItems.forEach((el, idx) => {
      const parentIsHero = el.closest('.hero-card');
      if (parentIsHero) {
        el.style.transitionDelay = `${Math.min(idx * 65, 240)}ms`;
      }
      revealObserver.observe(el);
    });
    document.querySelectorAll('.display-heading.reveal, .section-heading.reveal').forEach((el) => {
      revealObserver.observe(el);
    });
    inkRules.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     2b. Scroll Choreography Engine (Progress Bar, Hero Parallax, Timeline Beam)
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scroll-progress');
  const heroCard = document.querySelector('.hero-card');
  const heroMoon = document.querySelector('.winter-moon');
  const heroBirds = document.querySelector('.winter-birds');
  const heroSilhouette = document.querySelector('.winter-silhouette');
  const heroLeft = document.querySelector('.hero-left');
  const heroRight = document.querySelector('.hero-right');
  const heroPillars = document.querySelector('.hero-pillars');
  const timeline = document.getElementById('timeline');
  const timelineProgress = document.getElementById('timeline-progress');
  const timelineItems = document.querySelectorAll('.timeline-item');
  const chapterDots = document.querySelectorAll('.chapter-dot');
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link[href^="#"]');

  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;

  if (!prefersReducedMotion) {
    let scrollTicking = false;

    const updateScrollFX = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);

      // Track vertical scroll velocity for snow inertia
      scrollVelocity = Math.max(-28, Math.min(28, (y - lastScrollY) * 0.65));
      lastScrollY = y;

      // 1. Top glowing ember progress hairline
      if (progressBar) {
        const pct = Math.max(0, Math.min(1, y / maxScroll));
        progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
      }

      // 2. Hero multi-layer parallax & filmic recede
      if (heroCard && y < vh * 1.4) {
        const t = Math.max(0, Math.min(1, y / vh));
        const isDesktop = window.innerWidth > 720;

        if (isDesktop) {
          heroCard.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0) scale(${(1 - t * 0.045).toFixed(4)})`;
        } else {
          heroCard.style.transform = `translate3d(0, ${(y * 0.06).toFixed(1)}px, 0)`;
        }

        if (heroMoon) {
          heroMoon.style.transform = `translate3d(-50%, ${(y * 0.36).toFixed(1)}px, 0) scale(${(1 + t * 0.18).toFixed(4)})`;
          heroMoon.style.opacity = String(Math.max(0.25, 1 - t * 0.85).toFixed(3));
        }
        if (heroBirds) {
          heroBirds.style.transform = `translate3d(0, ${(-y * 0.18).toFixed(1)}px, 0)`;
        }
        if (heroSilhouette) {
          heroSilhouette.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0)`;
        }
        if (heroLeft) {
          heroLeft.style.transform = `translate3d(${isDesktop ? (-t * 28).toFixed(1) : 0}px, ${(-y * 0.24).toFixed(1)}px, 0)`;
          heroLeft.style.opacity = String(Math.max(0.15, 1 - t * 1.15).toFixed(3));
        }
        if (heroRight) {
          heroRight.style.transform = `translate3d(${isDesktop ? (t * 28).toFixed(1) : 0}px, ${(-y * 0.16).toFixed(1)}px, 0)`;
          heroRight.style.opacity = String(Math.max(0.15, 1 - t * 1.1).toFixed(3));
        }
        if (heroPillars) {
          heroPillars.style.transform = `translate3d(0, ${(-y * 0.08).toFixed(1)}px, 0)`;
          heroPillars.style.opacity = String(Math.max(0.2, 1 - t * 1.05).toFixed(3));
        }
      }

      // 3. Self-drawing Education timeline ember beam + glowing nodes
      if (timeline && timelineProgress) {
        const rect = timeline.getBoundingClientRect();
        const triggerStart = vh * 0.78;
        const raw = (triggerStart - rect.top) / Math.max(rect.height, 1);
        const clamped = Math.max(0, Math.min(1, raw));
        timelineProgress.style.transform = `scaleY(${clamped.toFixed(4)})`;

        timelineItems.forEach((item) => {
          const itemRect = item.getBoundingClientRect();
          item.classList.toggle('is-lit', itemRect.top < vh * 0.72);
        });
      }

      // 4. Sync chapter rail "Home" dot & clear top nav underline at very top
      if (y < vh * 0.35) {
        chapterDots.forEach((dot) => dot.classList.toggle('is-active', dot.dataset.section === 'top'));
        navAnchors.forEach((a) => a.classList.remove('is-active'));
      }

      scrollTicking = false;
    };

    const requestScrollFX = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollFX);
    };

    updateScrollFX();
    window.addEventListener('scroll', requestScrollFX, { passive: true });
    window.addEventListener('resize', requestScrollFX, { passive: true });

    // 5. Desktop 3D tilt + cursor ember spotlight on project & strength cards
    if (window.matchMedia('(pointer: fine)').matches) {
      const tiltCards = document.querySelectorAll('.project-card, .strength-card');
      tiltCards.forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const rx = (0.5 - py) * 7;
          const ry = (px - 0.5) * 7;
          card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
          card.classList.add('is-tilting');
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        });

        card.addEventListener('pointerleave', () => {
          card.classList.remove('is-tilting');
          card.style.transform = '';
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Active Section Link Tracking
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
          });
          chapterDots.forEach((dot) => {
            dot.classList.toggle('is-active', dot.dataset.section === id);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Skill Category Filter
     ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      skillCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
        if (matches) card.classList.add('is-visible');
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Toast Helper & Copy Email Action
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 2600);
  };

  const copyBtn = document.getElementById('copy-email-btn');
  const copyIcon = document.getElementById('copy-icon');
  const checkIcon = document.getElementById('check-icon');

  let copyResetTimer = null;

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || RECIPIENT_EMAIL;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }

      if (copyIcon && checkIcon) {
        copyIcon.setAttribute('hidden', '');
        checkIcon.removeAttribute('hidden');
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          copyIcon.removeAttribute('hidden');
          checkIcon.setAttribute('hidden', '');
        }, 1800);
      }
      showToast(`Copied ${email}`);
    });
  }

  /* ------------------------------------------------------------------------
     6. Contact Form Validation & Real Inbox Delivery (Web3Forms API)
     ------------------------------------------------------------------------ */
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const feedback = document.getElementById('form-feedback');

  const fields = {
    name: {
      el: document.getElementById('name'),
      error: document.getElementById('error-name'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name.')
    },
    phone: {
      el: document.getElementById('phone'),
      error: document.getElementById('error-phone'),
      validate: (v) => {
        const digits = v.replace(/\D/g, '');
        return digits.length >= 7 && digits.length <= 15
          ? ''
          : 'Please enter a valid phone number.';
      }
    },
    email: {
      el: document.getElementById('email'),
      error: document.getElementById('error-email'),
      validate: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
          ? ''
          : 'Please enter a valid email address.'
    },
    message: {
      el: document.getElementById('message'),
      error: document.getElementById('error-message'),
      validate: (v) =>
        v.trim().length >= 8
          ? ''
          : 'Please write a short message (at least 8 characters).'
    }
  };

  Object.values(fields).forEach(({ el, error, validate }) => {
    if (!el) return;
    el.addEventListener('input', () => {
      if (!el.classList.contains('is-invalid')) return;
      const msg = validate(el.value);
      el.classList.toggle('is-invalid', Boolean(msg));
      if (error) error.textContent = msg;
    });
  });

  const setFeedback = (type, html) => {
    if (!feedback) return;
    feedback.className = `form-feedback is-${type}`;
    feedback.innerHTML = html;
    feedback.hidden = false;
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const buildMailtoLink = (name, phone, email, message) => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  if (form && submitBtn) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (feedback) feedback.hidden = true;

      // Spam trap check (Web3Forms botcheck checkbox)
      const botcheck = form.querySelector('input[name="botcheck"]');
      if (botcheck && botcheck.checked) return;

      let valid = true;
      Object.values(fields).forEach(({ el, error, validate }) => {
        if (!el) return;
        const msg = validate(el.value);
        el.classList.toggle('is-invalid', Boolean(msg));
        if (error) error.textContent = msg;
        if (msg) valid = false;
      });

      if (!valid) return;

      const name = fields.name.el.value.trim();
      const phone = fields.phone.el.value.trim();
      const email = fields.email.el.value.trim();
      const message = fields.message.el.value.trim();

      const btnLabel = submitBtn.querySelector('.btn-label');
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');
      if (btnLabel) btnLabel.textContent = 'Sendingâ€¦';

      const mailto = buildMailtoLink(name, phone, email, message);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      try {
        const formData = new FormData(form);
        formData.set('name', name);
        formData.set('phone', phone);
        formData.set('email', email);
        formData.set('replyto', email);
        formData.set('subject', `Portfolio Message from ${name}`);
        formData.set('from_name', 'Aman Portfolio');
        formData.set('message', message);
        formData.delete('botcheck');

        const response = await fetch(WEB3FORMS_API_URL, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
          signal: controller.signal
        });

        clearTimeout(timeoutId);
        const data = await response.json().catch(() => ({}));

        if (response.ok && data.success === true) {
          setFeedback(
            'success',
            `Thank you, <strong>${escapeHtml(name)}</strong>! Your message has been sent directly to my inbox. I'll reply to <strong>${escapeHtml(email)}</strong> soon.`
          );
          form.reset();
          showToast('Message delivered successfully');
        } else {
          const apiMsg = typeof data.message === 'string' ? data.message.trim() : '';
          setFeedback(
            'error',
            `${apiMsg ? escapeHtml(apiMsg) + ' â€” ' : 'Could not deliver automatically right now. '}Please <a href="${mailto}">click here to send via your email app</a> instead.`
          );
        }
      } catch (err) {
        clearTimeout(timeoutId);
        const timedOut = err && err.name === 'AbortError';
        setFeedback(
          'error',
          `${timedOut ? 'Request timed out.' : 'Could not reach the mail service.'} Please <a href="${mailto}">send directly via your email app</a> instead.`
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.classList.remove('is-loading');
        if (btnLabel) btnLabel.textContent = 'Send Message';
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Minimalist Winter Snowfall / Frost Motes Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('snow-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      let flakes = [];
      let rafId = null;

      const createFlakes = () => {
        const count = Math.min(Math.max(Math.floor(width / 26), 28), 64);
        flakes = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + Math.random() * 1.9,
          vy: 0.16 + Math.random() * 0.42,
          vx: (Math.random() - 0.5) * 0.18,
          drift: Math.random() * Math.PI * 2,
          driftSpeed: 0.004 + Math.random() * 0.008,
          alpha: 0.12 + Math.random() * 0.34
        }));
      };

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createFlakes();
      };

      const tick = () => {
        ctx.clearRect(0, 0, width, height);
        scrollVelocity *= 0.88;
        for (const f of flakes) {
          f.drift += f.driftSpeed;
          f.y += f.vy - scrollVelocity * (0.04 + f.r * 0.03);
          f.x += f.vx + Math.sin(f.drift) * 0.14;

          if (f.y > height + 6) {
            f.y = -6;
            f.x = Math.random() * width;
          }
          if (f.x > width + 6) f.x = -6;
          if (f.x < -6) f.x = width + 6;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          const isLight = document.documentElement.dataset.theme === 'light';
          ctx.fillStyle = isLight
            ? `rgba(180, 148, 128, ${f.alpha * 0.65})`
            : `rgba(255, 244, 235, ${f.alpha})`;
          ctx.fill();
        }
        rafId = window.requestAnimationFrame(tick);
      };

      resize();
      tick();

      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !rafId) {
          tick();
        }
      });
    }
  }
  /* ------------------------------------------------------------------------
     8. Hanging Chinese Lantern Light-Mode Toggle
        Default stays evening dark mode; clicking the glowing dim lantern
        under the hut's roof lights up the entire site in warm winter-morning
        light mode (with an expanding golden ripple from the lantern).
     ------------------------------------------------------------------------ */
  const hutLantern = document.getElementById('hut-lantern');
  const lanternBody = document.querySelector('#hut-lantern .lantern-body');
  const lanternHitbox = document.getElementById('lantern-hitbox');
  const lanternWave = document.getElementById('lantern-wave');

  if (hutLantern && lanternBody && lanternHitbox) {
    const syncLanternHitbox = () => {
      const rect = lanternBody.getBoundingClientRect();
      // Hide hitbox when lantern has scrolled out of view above navbar
      const visible = rect.width > 0 && rect.bottom > 60 && rect.top < window.innerHeight;
      if (!visible) {
        lanternHitbox.style.pointerEvents = 'none';
        lanternHitbox.style.opacity = '0';
        return;
      }
      const w = Math.max(40, rect.width + 18);
      const h = Math.max(54, rect.height + 26);
      lanternHitbox.style.pointerEvents = 'auto';
      lanternHitbox.style.opacity = '1';
      lanternHitbox.style.width = `${w.toFixed(1)}px`;
      lanternHitbox.style.height = `${h.toFixed(1)}px`;
      lanternHitbox.style.left = `${(rect.left + rect.width / 2 - w / 2).toFixed(1)}px`;
      lanternHitbox.style.top = `${(rect.top + rect.height / 2 - h / 2 + 4).toFixed(1)}px`;
    };

    const toggleLanternLight = () => {
      const rect = lanternBody.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const html = document.documentElement;
      const turningOn = html.dataset.theme !== 'light';

      if (turningOn) {
        html.dataset.theme = 'light';
        lanternHitbox.setAttribute('aria-pressed', 'true');
        lanternHitbox.setAttribute('aria-label', 'Turn off light mode');
        lanternHitbox.setAttribute('title', 'Click lantern to return to winter evening');
        showToast('Lantern lit — winter morning mode');
      } else {
        delete html.dataset.theme;
        lanternHitbox.setAttribute('aria-pressed', 'false');
        lanternHitbox.setAttribute('aria-label', 'Turn on light mode');
        lanternHitbox.setAttribute('title', 'Click lantern to turn on light mode');
        showToast('Evening mode restored');
      }

      if (lanternWave && !prefersReducedMotion) {
        lanternWave.style.left = `${cx.toFixed(1)}px`;
        lanternWave.style.top = `${cy.toFixed(1)}px`;
        lanternWave.classList.remove('is-bursting');
        void lanternWave.offsetWidth;
        lanternWave.classList.add('is-bursting');
      }
      lanternHitbox.blur();
    };

    lanternHitbox.addEventListener('click', toggleLanternLight);

    // Keep hitbox locked to lantern during resize, scroll parallax & subtle sway
    let syncTick = false;
    const requestSync = () => {
      if (syncTick) return;
      syncTick = true;
      window.requestAnimationFrame(() => {
        syncLanternHitbox();
        syncTick = false;
      });
    };

    syncLanternHitbox();
    window.addEventListener('scroll', requestSync, { passive: true });
    window.addEventListener('resize', requestSync, { passive: true });
    window.addEventListener('load', syncLanternHitbox);
  }
})();
