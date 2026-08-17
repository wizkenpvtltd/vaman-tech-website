/* Vaman Tech — interactions */
(function () {
    'use strict';

    var root = document.documentElement;

    /* ---------- Theme toggle (persisted) ---------- */
    var themeToggle = document.getElementById('themeToggle');

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        try { localStorage.setItem('vt-theme', theme); } catch (e) {}

        if (themeToggle) {
            var next = theme === 'dark' ? 'light' : 'dark';
            themeToggle.setAttribute('aria-label', 'Switch to ' + next + ' mode');
        }
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', theme === 'dark' ? '#0A0E14' : '#FFFFFF');
    }

    if (themeToggle) {
        applyTheme(root.getAttribute('data-theme') || 'dark');
        themeToggle.addEventListener('click', function () {
            applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
        });
    }

    /* ---------- Mobile menu ---------- */
    var menuToggle = document.getElementById('menuToggle');
    var mobileMenu = document.getElementById('mobileMenu');

    function closeMenu() {
        if (!mobileMenu) return;
        mobileMenu.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
    }

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function () {
            var open = mobileMenu.classList.toggle('open');
            menuToggle.classList.toggle('open', open);
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        });

        mobileMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeMenu();
        });
    }

    /* ---------- Accordions ---------- */
    document.querySelectorAll('[data-accordion]').forEach(function (group) {
        var items = Array.prototype.slice.call(group.querySelectorAll('.acc-item'));

        items.forEach(function (item) {
            var trigger = item.querySelector('.acc-trigger');
            if (!trigger) return;

            trigger.addEventListener('click', function () {
                var willOpen = !item.classList.contains('open');

                // One panel open at a time within a group.
                items.forEach(function (other) {
                    other.classList.remove('open');
                    var t = other.querySelector('.acc-trigger');
                    if (t) t.setAttribute('aria-expanded', 'false');
                });

                if (willOpen) {
                    item.classList.add('open');
                    trigger.setAttribute('aria-expanded', 'true');
                }
            });
        });
    });

    /* ---------- Flip cards (hover is CSS; this adds tap + keyboard) ---------- */
    document.querySelectorAll('.flip-card').forEach(function (card) {
        function toggle() {
            var flipped = card.classList.toggle('flipped');
            card.setAttribute('aria-pressed', String(flipped));
        }

        card.addEventListener('click', toggle);
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle();
            }
        });
        // Leaving with the pointer clears a tap-flip so hover stays predictable.
        card.addEventListener('mouseleave', function () {
            card.classList.remove('flipped');
            card.setAttribute('aria-pressed', 'false');
        });
    });

    /* ---------- Navbar shadow on scroll ---------- */
    var navbar = document.getElementById('navbar');
    if (navbar) {
        var ticking = false;
        window.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(function () {
                navbar.classList.toggle('scrolled', window.scrollY > 24);
                ticking = false;
            });
        }, { passive: true });
    }

    /* ---------- Hero video fallback ---------- */
    var heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        heroVideo.addEventListener('error', function () {
            heroVideo.remove();
            var hero = document.querySelector('.hero');
            if (hero) {
                hero.style.background =
                    'linear-gradient(135deg, #0B3FA3 0%, #0A6B8F 55%, #0F7A54 100%)';
            }
        });
    }

    /* ---------- Contact form ----------
       NOTE: no backend is wired up yet. This validates and reports locally only;
       submissions are NOT delivered anywhere. Replace with a real endpoint
       (Formspree, a Vercel serverless function, etc.) before launch. */
    var form = document.getElementById('contactForm');
    var note = document.getElementById('formNote');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = form.elements.name;
            var email = form.elements.email;
            var invalid = null;

            [name, email].forEach(function (field) {
                var ok = field.value.trim() !== '' &&
                         (field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
                field.setAttribute('aria-invalid', String(!ok));
                if (!ok && !invalid) invalid = field;
            });

            if (invalid) {
                note.textContent = 'Please enter a valid name and work email.';
                invalid.focus();
                return;
            }

            note.textContent =
                'Not yet connected — this form needs a backend endpoint before it can send.';
        });
    }
})();
