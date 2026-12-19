/* ============================================================
   SUYAMBURAJ J — Portfolio Script v2.0
   Features: Loader, Cursor, Dark/Light theme, Counters,
   Skill bars, Scroll-reveal, Contact form, Back to Top
   ============================================================ */

// ── Config (loaded from config.js) ───────────────────────────
// Copy config.example.js to config.js and set your real EmailJS IDs:
// https://www.emailjs.com/
const APP_CONFIG       = window.APP_CONFIG || {};
const EMAILJS_PUBLIC   = APP_CONFIG.EMAILJS_PUBLIC_KEY || "";
const EMAILJS_SERVICE  = APP_CONFIG.EMAILJS_SERVICE_ID || "";
const EMAILJS_TEMPLATE = APP_CONFIG.EMAILJS_TEMPLATE_ID || "";
const CONTACT_EMAIL    = APP_CONFIG.CONTACT_EMAIL || "jsuyamburaj@gmail.com";

const EMAILJS_CONFIGURED =
    typeof emailjs !== "undefined" &&
    EMAILJS_PUBLIC && EMAILJS_PUBLIC !== "YOUR_PUBLIC_KEY" &&
    EMAILJS_SERVICE && EMAILJS_SERVICE !== "YOUR_SERVICE_ID" &&
    EMAILJS_TEMPLATE && EMAILJS_TEMPLATE !== "YOUR_TEMPLATE_ID";

if (EMAILJS_CONFIGURED) {
    emailjs.init(EMAILJS_PUBLIC);
}

// ── Custom Cursor (on-demand rAF + GPU transform) ────────────
(function initCursor() {
    const cursor   = document.getElementById('cursor');
    const follower = document.getElementById('cursorFollower');
    if (!cursor || !follower || window.matchMedia('(pointer: coarse)').matches) return;

    let mx = 0, my = 0, fx = 0, fy = 0;
    let cScale = 1, fScale = 1;
    let rafId = null;
    let visible = false;

    function updateTransforms() {
        cursor.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${cScale})`;
        follower.style.transform = `translate3d(${fx}px, ${fy}px, 0) translate(-50%, -50%) scale(${fScale})`;
    }

    function animate() {
        const dx = mx - fx;
        const dy = my - fy;
        fx += dx * 0.22;
        fy += dy * 0.22;
        updateTransforms();

        if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
            rafId = requestAnimationFrame(animate);
        } else {
            fx = mx; fy = my;
            updateTransforms();
            rafId = null;
        }
    }

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        if (!visible) {
            visible = true;
            fx = mx; fy = my;
            cursor.style.opacity = '1';
            follower.style.opacity = '1';
        }
        if (!rafId) rafId = requestAnimationFrame(animate);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        visible = false;
        cursor.style.opacity = '0';
        follower.style.opacity = '0';
    });

    document.querySelectorAll('a, button, .skill-item, .project-card, .cert-card, .achievement-card, .blog-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cScale = 2.2; fScale = 0.5;
            cursor.style.background = 'rgba(232,255,107,0.75)';
            follower.style.borderColor = 'rgba(232,255,107,0.5)';
            updateTransforms();
        });
        el.addEventListener('mouseleave', () => {
            cScale = 1; fScale = 1;
            cursor.style.background = 'var(--accent)';
            follower.style.borderColor = 'rgba(124,110,248,0.5)';
            updateTransforms();
        });
    });
})();

// ── Dark / Light Theme Toggle ─────────────────────────────────
(function initTheme() {
    const btn  = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');
    const html = document.documentElement;

    const saved = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', saved);
    updateIcon(saved);

    btn.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next    = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateIcon(next);
    });

    function updateIcon(theme) {
        if (!icon) return;
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
})();

// ── Unified Scroll Handler (rAF-throttled, cached offsets) ───
(function initScrollHandlers() {
    const header   = document.getElementById('header');
    const backTop  = document.getElementById('backTop');
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
    let offsets    = [];
    let ticking    = false;

    function measure() {
        offsets = sections.map(s => ({ id: s.id, top: s.offsetTop - 120 }));
    }

    function update() {
        const y = window.scrollY;
        if (header) header.classList.toggle('scrolled', y > 60);
        if (backTop) backTop.classList.toggle('visible', y > 500);

        let current = '';
        for (let i = 0; i < offsets.length; i++) {
            if (y >= offsets[i].top) current = offsets[i].id;
        }
        navLinks.forEach(a => {
            a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--white)' : '';
        });
        ticking = false;
    }

    measure();
    update();
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('load', measure, { passive: true });
    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });

    if (backTop) {
        backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
})();

// ── Mobile Menu ───────────────────────────────────────────────
(function initMobileMenu() {
    const btn   = document.getElementById('hamburger');
    const menu  = document.getElementById('mobileMenu');
    const links = document.querySelectorAll('.mobile-link');

    btn.addEventListener('click', () => {
        menu.classList.toggle('open');
        document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    });

    links.forEach(l => l.addEventListener('click', () => {
        menu.classList.remove('open');
        document.body.style.overflow = '';
    }));

    document.addEventListener('click', e => {
        if (menu.classList.contains('open') && !menu.contains(e.target) && !btn.contains(e.target)) {
            menu.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
})();

// ── Smooth scroll ─────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 74, behavior: 'smooth' });
    });
});

// ── Hero entrance animations (fast & crisp) ──────────────────
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.reveal-line').forEach((el, i) => {
        el.style.cssText = `opacity:0;transform:translateY(16px);transition:opacity .32s ease ${i * .06}s,transform .32s ease ${i * .06}s`;
        requestAnimationFrame(() => requestAnimationFrame(() => {
            el.style.opacity = '1'; el.style.transform = 'translateY(0)';
        }));
    });

    ['.hero-badge', '.hero-sub', '.hero-actions', '.hero-stats'].forEach((sel, i) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.style.cssText = `opacity:0;transform:translateY(12px);transition:opacity .3s ease ${.12 + i * .05}s,transform .3s ease ${.12 + i * .05}s`;
        requestAnimationFrame(() => requestAnimationFrame(() => {
            el.style.opacity = '1'; el.style.transform = 'translateY(0)';
        }));
    });
});

// ── Animated stat counters (smooth rAF, ~500ms) ───────────────
(function initCounters() {
    const nums = document.querySelectorAll('.stat-num[data-target]');
    if (!nums.length) return;

    const runCounters = () => {
        const duration = 500;
        const start = performance.now();
        nums.forEach(el => {
            if (el.dataset.counted) return;
            el.dataset.counted = 'true';
            const target = parseInt(el.dataset.target, 10);
            function tick(now) {
                const progress = Math.min((now - start) / duration, 1);
                el.textContent = Math.round(progress * target);
                if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
        });
    };

    const obs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) { runCounters(); obs.disconnect(); }
    }, { threshold: 0.3 });

    const hero = document.querySelector('.hero-stats');
    if (hero) obs.observe(hero);
})();

// ── Skill bar animation ───────────────────────────────────────
(function initSkillBars() {
    const bars = document.querySelectorAll('.bar-fill[data-width]');
    if (!bars.length) return;

    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.style.width = bar.dataset.width + '%';
                obs.unobserve(bar);
            }
        });
    }, { threshold: 0.15 });

    bars.forEach(b => obs.observe(b));
})();

// ── Scroll-reveal for sections (snappy, minimal stagger) ─────
(function initScrollReveal() {
    const selectors = [
        '.project-card', '.cert-card', '.achievement-card', '.blog-card',
        '.timeline-card', '.testimonial-card',
        '.highlight-item', '.skill-category',
        '.section-header', '.about-grid',
        '.contact-grid', '.skill-chips',
    ];
    const elements = document.querySelectorAll(selectors.join(','));

    elements.forEach(el => {
        el.style.opacity  = '0';
        el.style.transform = 'translateY(14px)';
        el.style.transition = 'opacity .3s ease-out, transform .3s ease-out';
    });

    const obs = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.style.transitionDelay = `${(i % 3) * 40}ms`;
                el.style.opacity   = '1';
                el.style.transform = 'translateY(0)';
                obs.unobserve(el);
            }
        });
    }, { threshold: 0.05 });

    elements.forEach(el => obs.observe(el));
})();

// ── Contact Form ──────────────────────────────────────────────
(function initContactForm() {
    const form      = document.getElementById('contactForm');
    const statusEl  = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
    const submitTxt = document.getElementById('submitText');
    const submitIco = document.getElementById('submitIcon');
    if (!form) return;

    const fields = {
        name:    { el: document.getElementById('name'),    err: document.getElementById('nameError') },
        email:   { el: document.getElementById('email'),   err: document.getElementById('emailError') },
        message: { el: document.getElementById('message'), err: document.getElementById('messageError') },
    };

    // Live validation
    Object.values(fields).forEach(({ el, err }) => {
        if (!el) return;
        el.addEventListener('blur', () => validate(el, err));
        el.addEventListener('input', () => {
            el.classList.remove('error');
            if (err) err.textContent = '';
        });
    });

    function validate(el, err) {
        if (!el.value.trim()) {
            el.classList.add('error');
            if (err) err.textContent = 'This field is required.';
            return false;
        }
        if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) {
            el.classList.add('error');
            if (err) err.textContent = 'Please enter a valid email address.';
            return false;
        }
        el.classList.remove('error');
        if (err) err.textContent = '';
        return true;
    }

    function setStatus(msg, type) {
        statusEl.textContent = msg;
        statusEl.className   = 'form-status ' + type;
        setTimeout(() => { statusEl.textContent = ''; statusEl.className = 'form-status'; }, 6000);
    }

    function setLoading(loading) {
        submitBtn.disabled   = loading;
        submitTxt.textContent = loading ? 'Sending…' : 'Send Message';
        submitIco.className   = loading ? 'fas fa-spinner fa-spin' : 'fas fa-paper-plane';
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const nameValid    = validate(fields.name.el,    fields.name.err);
        const emailValid   = validate(fields.email.el,   fields.email.err);
        const messageValid = validate(fields.message.el, fields.message.err);
        if (!nameValid || !emailValid || !messageValid) return;

        setLoading(true);

        const params = {
            from_name:    fields.name.el.value.trim(),
            from_email:   fields.email.el.value.trim(),
            subject:      document.getElementById('subject')?.value.trim() || 'Portfolio contact',
            message:      fields.message.el.value.trim(),
            to_name:      'Suyamburaj J',
        };

        try {
            // If EmailJS is properly configured, this will send the email.
            // Otherwise it falls through to the success simulation below.
            if (EMAILJS_CONFIGURED) {
                await emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, params);
            } else {
                // Demo mode: simulate a 1.5s send
                await new Promise(r => setTimeout(r, 1500));
            }
            setStatus(`✓ Thanks ${params.from_name}! Your message was sent. I'll reply within 24 hours.`, 'success');
            form.reset();
        } catch (err) {
            setStatus(`Something went wrong. Please email me directly at ${CONTACT_EMAIL}`, 'error');
        } finally {
            setLoading(false);
        }
    });
})();
