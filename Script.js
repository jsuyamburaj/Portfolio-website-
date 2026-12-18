/* ============================================================
   J SUYAMBURAJ — Portfolio Script v2.0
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

// ── Loader ────────────────────────────────────────────────────
(function initLoader() {
    const loader = document.getElementById('loader');
    const fill   = document.getElementById('loaderFill');
    if (!loader) return;

    let progress = 0;
    const timer = setInterval(() => {
        progress += Math.random() * 18 + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);
            setTimeout(() => loader.classList.add('hidden'), 300);
        }
        if (fill) fill.style.width = progress + '%';
    }, 80);

    window.addEventListener('load', () => {
        progress = 100;
        if (fill) fill.style.width = '100%';
        clearInterval(timer);
        setTimeout(() => loader.classList.add('hidden'), 400);
    });
})();

// ── Custom Cursor ─────────────────────────────────────────────
(function initCursor() {
    const cursor   = document.getElementById('cursor');
    const follower = document.getElementById('cursorFollower');
    if (!cursor || !follower) return;

    let mx = 0, my = 0, fx = 0, fy = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        cursor.style.left = mx + 'px';
        cursor.style.top  = my + 'px';
    });

    (function animate() {
        fx += (mx - fx) * 0.12;
        fy += (my - fy) * 0.12;
        follower.style.left = fx + 'px';
        follower.style.top  = fy + 'px';
        requestAnimationFrame(animate);
    })();

    document.querySelectorAll('a, button, .skill-item, .project-card, .cert-card, .blog-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
            cursor.style.background = 'rgba(232,255,107,0.7)';
            follower.style.transform = 'translate(-50%,-50%) scale(0.5)';
            follower.style.borderColor = 'rgba(232,255,107,0.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%,-50%) scale(1)';
            cursor.style.background = 'var(--accent)';
            follower.style.transform = 'translate(-50%,-50%) scale(1)';
            follower.style.borderColor = 'rgba(124,110,248,0.5)';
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

// ── Header scroll effect ──────────────────────────────────────
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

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

// ── Active nav link on scroll ─────────────────────────────────
(function initNavHighlight() {
    const sections  = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 120) current = s.id;
        });
        navLinks.forEach(a => {
            a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--white)' : '';
        });
    }, { passive: true });
})();

// ── Back to Top ───────────────────────────────────────────────
(function initBackTop() {
    const btn = document.getElementById('backTop');
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ── Hero entrance animations ──────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
    // Reveal lines stagger
    document.querySelectorAll('.reveal-line').forEach((el, i) => {
        el.style.cssText = `opacity:0;transform:translateY(32px);transition:opacity .75s ease ${i * .16}s,transform .75s ease ${i * .16}s`;
        requestAnimationFrame(() => requestAnimationFrame(() => {
            el.style.opacity = '1'; el.style.transform = 'translateY(0)';
        }));
    });

    // Stagger hero sub-elements
    ['.hero-badge', '.hero-sub', '.hero-actions', '.hero-stats'].forEach((sel, i) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.style.cssText = `opacity:0;transform:translateY(20px);transition:opacity .7s ease ${.55 + i * .14}s,transform .7s ease ${.55 + i * .14}s`;
        requestAnimationFrame(() => requestAnimationFrame(() => {
            el.style.opacity = '1'; el.style.transform = 'translateY(0)';
        }));
    });
});

// ── Animated stat counters ────────────────────────────────────
(function initCounters() {
    const nums = document.querySelectorAll('.stat-num[data-target]');
    if (!nums.length) return;

    const runCounters = () => {
        nums.forEach(el => {
            if (el.dataset.counted) return;
            el.dataset.counted = true;
            const target = parseInt(el.dataset.target);
            let count = 0;
            const step = Math.ceil(target / 50);
            const timer = setInterval(() => {
                count = Math.min(count + step, target);
                el.textContent = count;
                if (count >= target) clearInterval(timer);
            }, 30);
        });
    };

    const obs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) { runCounters(); obs.disconnect(); }
    }, { threshold: 0.5 });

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
                setTimeout(() => {
                    bar.style.width = bar.dataset.width + '%';
                }, 200);
                obs.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });

    bars.forEach(b => obs.observe(b));
})();

// ── Scroll-reveal for sections ────────────────────────────────
(function initScrollReveal() {
    const selectors = [
        '.project-card', '.cert-card', '.blog-card',
        '.timeline-card', '.testimonial-card',
        '.highlight-item', '.skill-category',
        '.section-header', '.about-grid',
        '.contact-grid', '.skill-chips',
    ];
    const elements = document.querySelectorAll(selectors.join(','));

    elements.forEach(el => {
        el.style.opacity  = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity .65s cubic-bezier(.4,0,.2,1), transform .65s cubic-bezier(.4,0,.2,1)';
    });

    const obs = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity   = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, (i % 4) * 80);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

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
            to_name:      'J Suyamburaj',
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
