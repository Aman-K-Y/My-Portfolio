/* ==========================================================================
   Aman Kumar Yadav — Portfolio Interactions
   - Quiet winter-evening snowfall canvas
   - Scroll-triggered reveals & active nav state
   - Skill category filtering
   - One-click email copy with toast feedback
   - Real email delivery via FormSubmit AJAX endpoint
   ========================================================================== */

(() => {
  'use strict';

  const RECIPIENT_EMAIL = 'amankmrydv1514@gmail.com';
  const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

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
     2. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -12px 0px' }
    );

    revealItems.forEach((el, idx) => {
      const parentIsHero = el.closest('.hero-card');
      if (parentIsHero) {
        el.style.transitionDelay = `${Math.min(idx * 65, 260)}ms`;
      }
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Link Tracking
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link[href^="#"]');

  if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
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
     6. Contact Form Validation & Real Inbox Delivery (FormSubmit AJAX)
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

      // Spam trap check
      const honeypot = form.querySelector('input[name="_honey"]');
      if (honeypot && honeypot.value.trim() !== '') return;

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
      if (btnLabel) btnLabel.textContent = 'Sending…';

      const mailto = buildMailtoLink(name, phone, email, message);
      const isLocalPreview =
        window.location.protocol === 'file:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      // Build FormData (avoids slow CORS OPTIONS preflight with FormSubmit)
      const payload = new FormData();
      payload.append('name', name);
      payload.append('phone', phone);
      payload.append('email', email);
      payload.append('message', message);
      payload.append('_replyto', email);
      payload.append('_subject', `Portfolio Message from ${name}`);
      payload.append('_template', 'table');
      payload.append('_captcha', 'false');

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      try {
        const response = await fetch(FORMSUBMIT_AJAX_URL, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: payload,
          signal: controller.signal
        });

        clearTimeout(timeoutId);
        const rawText = await response.text();
        let data = {};
        try {
          data = JSON.parse(rawText);
        } catch {
          data = {};
        }

        if (response.ok && (data.success === true || data.success === 'true')) {
          setFeedback(
            'success',
            `Thank you, <strong>${escapeHtml(name)}</strong>! Your message has been sent directly to my inbox. I'll reply to <strong>${escapeHtml(email)}</strong> soon.`
          );
          form.reset();
          showToast('Message delivered successfully');
        } else {
          const apiMsg = typeof data.message === 'string' ? data.message.trim() : '';
          if (apiMsg.toLowerCase().includes('activat')) {
            setFeedback(
              'error',
              `One-time activation email sent to <strong>${RECIPIENT_EMAIL}</strong>. Check your inbox (and Spam) and click <strong>Activate Form</strong> once. After that, every message arrives directly! Or <a href="${mailto}">send via your email app now</a>.`
            );
          } else if (isLocalPreview) {
            setFeedback(
              'error',
              `${apiMsg ? escapeHtml(apiMsg) + ' ' : ''}FormSubmit requires your live <strong>HTTPS</strong> site (Netlify or GitHub Pages) to deliver messages reliably. You can also <a href="${mailto}">test via your email app</a>.`
            );
          } else {
            setFeedback(
              'error',
              `${apiMsg ? escapeHtml(apiMsg) + ' — ' : 'Could not deliver automatically right now. '}Please <a href="${mailto}">click here to send via your email app</a> instead.`
            );
          }
        }
      } catch (err) {
        clearTimeout(timeoutId);
        const timedOut = err && err.name === 'AbortError';
        if (timedOut) {
          setFeedback(
            'error',
            `Request timed out${isLocalPreview ? ' (FormSubmit often blocks or delays local 127.0.0.1 previews — it works once deployed to Netlify/GitHub Pages)' : ''}. Please <a href="${mailto}">send directly via your email app</a> instead.`
          );
        } else {
          setFeedback(
            'error',
            `Could not reach the mail service${isLocalPreview ? ' from this local preview (deploy to Netlify/GitHub Pages for live delivery)' : ''}. You can <a href="${mailto}">send directly via your email app</a> instead.`
          );
        }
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
        for (const f of flakes) {
          f.drift += f.driftSpeed;
          f.y += f.vy;
          f.x += f.vx + Math.sin(f.drift) * 0.14;

          if (f.y > height + 6) {
            f.y = -6;
            f.x = Math.random() * width;
          }
          if (f.x > width + 6) f.x = -6;
          if (f.x < -6) f.x = width + 6;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 244, 235, ${f.alpha})`;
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
})();
