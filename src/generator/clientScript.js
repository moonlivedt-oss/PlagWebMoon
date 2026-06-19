function generateJS(data) {
    return `(function () {
    'use strict';

    // ===== Переключатель темы =====
    function initThemeToggle() {
        const toggle = document.querySelector('.theme-toggle');
        const root = document.documentElement;

        // Определяем начальную тему: сохранённая → системная → светлая
        const saved = localStorage.getItem('site-theme');
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initial = saved || (systemDark ? 'dark' : 'light');
        root.setAttribute('data-theme', initial);

        if (!toggle) return;

        toggle.addEventListener('click', function () {
            const current = root.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            localStorage.setItem('site-theme', next);
        });

        // Реагируем на изменение системной темы, если пользователь не выбирал руками
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
            if (!localStorage.getItem('site-theme')) {
                root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
            }
        });
    }

    // ===== Плавная прокрутка по якорям =====
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (link) {
            link.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (!href || href === '#') return;
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    const menu = document.getElementById('nav-menu');
                    const toggle = document.querySelector('.nav-toggle');
                    if (menu && menu.classList.contains('open')) {
                        menu.classList.remove('open');
                        if (toggle) toggle.setAttribute('aria-expanded', 'false');
                    }
                }
            });
        });
    }

    // ===== Гамбургер-меню =====
    function initNavToggle() {
        const toggle = document.querySelector('.nav-toggle');
        const menu = document.getElementById('nav-menu');
        if (!toggle || !menu) return;
        toggle.addEventListener('click', function () {
            const isOpen = menu.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
        });
    }

    // ===== Обработка форм =====
    function initForms() {
        // Связка range-инпутов с output для live-обновления значения
        document.querySelectorAll('input[type="range"]').forEach(function (range) {
            const out = document.querySelector('output[data-for="' + range.id + '"]');
            if (!out) return;
            const update = function () { out.textContent = range.value; };
            range.addEventListener('input', update);
            update();
        });

        document.querySelectorAll('.contact-form, .custom-form, .newsletter-form').forEach(function (form) {
            // Очистка ошибок при вводе
            form.addEventListener('input', function (e) {
                const t = e.target;
                if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) {
                    clearFieldError(t);
                }
            });

            form.addEventListener('submit', function (e) {
                e.preventDefault();
                let valid = true;

                // Сбрасываем все ошибки
                form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
                form.querySelectorAll('.has-error').forEach(function (el) { el.classList.remove('has-error'); });

                // Валидируем
                const inputs = form.querySelectorAll('input, textarea, select');
                inputs.forEach(function (input) {
                    if (!validateField(input)) valid = false;
                });

                // Группы radio: required только если хотя бы у одного есть required
                const radioGroups = {};
                form.querySelectorAll('input[type="radio"]').forEach(function (r) {
                    if (!radioGroups[r.name]) radioGroups[r.name] = { required: false, checked: false, el: r };
                    if (r.required) radioGroups[r.name].required = true;
                    if (r.checked) radioGroups[r.name].checked = true;
                });
                Object.keys(radioGroups).forEach(function (name) {
                    const g = radioGroups[name];
                    if (g.required && !g.checked) {
                        showFieldError(g.el, 'Выберите вариант');
                        valid = false;
                    }
                });

                if (!valid) return;

                const recipient = form.getAttribute('data-recipient');
                if (recipient) {
                    sendFormByMailto(form, recipient);
                } else {
                    alert('Спасибо! Мы получили ваше сообщение и свяжемся в ближайшее время.');
                }
                form.reset();
                // Сбрасываем range outputs к стартовым значениям
                form.querySelectorAll('input[type="range"]').forEach(function (range) {
                    const out = document.querySelector('output[data-for="' + range.id + '"]');
                    if (out) out.textContent = range.value;
                });
            });
        });
    }

    function sendFormByMailto(form, recipient) {
        const lines = [];
        form.querySelectorAll('input, textarea, select').forEach(function (field) {
            if (!field.name || field.type === 'submit' || field.type === 'button' || field.type === 'file') return;
            if (field.type === 'checkbox' || field.type === 'radio') {
                if (!field.checked) return;
            }
            const baseName = field.name.replace(/\\[\\]$/, '');
            const labelEl = (field.id && form.querySelector('label[for="' + field.id + '"]')) || field.closest('label') || field.closest('.form-field, .form-field-group');
            const labelText = (labelEl ? labelEl.textContent : baseName).replace(/\\*/g, '').trim();
            const value = field.value;
            if (!value) return;
            lines.push(labelText + ': ' + value);
        });
        const hasFile = Array.from(form.querySelectorAll('input[type="file"]')).some(function (f) { return f.files && f.files.length; });
        if (hasFile) lines.push('(вложенные файлы нужно будет прислать отдельно — mailto не поддерживает прикрепление файлов)');

        const subject = encodeURIComponent('Новое сообщение с сайта');
        const body = encodeURIComponent(lines.join('\\n'));
        window.location.href = 'mailto:' + encodeURIComponent(recipient) + '?subject=' + subject + '&body=' + body;
        alert('Сейчас откроется ваш почтовый клиент с заполненным письмом — просто нажмите «Отправить» в нём.');
    }

    function validateField(input) {
        // Пропускаем submit-кнопки, поля без проверки, чекбоксы внутри group
        if (input.type === 'submit' || input.type === 'button') return true;
        if (input.type === 'radio') return true; // обрабатывается отдельно

        const value = input.value;

        // required
        if (input.required) {
            if (input.type === 'checkbox') {
                if (!input.checked) {
                    showFieldError(input, input.dataset.error || 'Обязательное поле');
                    return false;
                }
            } else if (!value || (typeof value === 'string' && !value.trim())) {
                showFieldError(input, input.dataset.error || 'Обязательное поле');
                return false;
            }
        }

        if (!value || !value.trim || !value.trim()) return true; // пустые необязательные — ок

        // pattern
        if (input.pattern) {
            try {
                const re = new RegExp('^(?:' + input.pattern + ')$');
                if (!re.test(value)) {
                    showFieldError(input, input.dataset.error || 'Неверный формат');
                    return false;
                }
            } catch (err) { /* битый pattern — пропускаем */ }
        }

        // minlength / maxlength
        if (input.minLength > 0 && value.length < input.minLength) {
            showFieldError(input, input.dataset.error || 'Минимум ' + input.minLength + ' символов');
            return false;
        }

        // min / max для number/range/date
        if (input.type === 'number' || input.type === 'range') {
            const num = parseFloat(value);
            if (input.min !== '' && num < parseFloat(input.min)) {
                showFieldError(input, input.dataset.error || 'Минимум ' + input.min);
                return false;
            }
            if (input.max !== '' && num > parseFloat(input.max)) {
                showFieldError(input, input.dataset.error || 'Максимум ' + input.max);
                return false;
            }
        }

        // email
        if (input.type === 'email') {
            if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(value)) {
                showFieldError(input, input.dataset.error || 'Введите корректный email');
                return false;
            }
        }

        // url
        if (input.type === 'url') {
            try { new URL(value); } catch (err) {
                showFieldError(input, input.dataset.error || 'Введите корректный URL');
                return false;
            }
        }

        return true;
    }

    function showFieldError(input, message) {
        // Находим контейнер поля
        const wrapper = input.closest('.form-field, .form-field-group, .form-field-checkbox-single') || input.parentNode;
        if (!wrapper) return;
        wrapper.classList.add('has-error');
        // Удалим предыдущее сообщение
        const old = wrapper.querySelector('.field-error-msg');
        if (old) old.remove();
        // Добавим новое
        const err = document.createElement('span');
        err.className = 'field-error-msg';
        err.textContent = message;
        wrapper.appendChild(err);
    }

    function clearFieldError(input) {
        const wrapper = input.closest('.form-field, .form-field-group, .form-field-checkbox-single') || input.parentNode;
        if (!wrapper) return;
        wrapper.classList.remove('has-error');
        const old = wrapper.querySelector('.field-error-msg');
        if (old) old.remove();
    }

    // ===== Анимация появления при скролле =====
    function initRevealAnimations() {
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
            return;
        }
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
    }

    // ===== Анимация счётчиков =====
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        if (!counters.length || !('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'), 10);
                const suffix = el.getAttribute('data-suffix') || '';
                if (isNaN(target)) return;
                const duration = 1800;
                const start = performance.now();
                function step(now) {
                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const value = Math.floor(target * eased);
                    el.textContent = value + suffix;
                    if (progress < 1) requestAnimationFrame(step);
                }
                requestAnimationFrame(step);
                observer.unobserve(el);
            });
        }, { threshold: 0.5 });
        counters.forEach(function (el) { observer.observe(el); });
    }

    // ===== Карусель отзывов (layout: single-large) =====
    function initTestimonialCarousels() {
        document.querySelectorAll('[data-testimonial-carousel]').forEach(function (carousel) {
            const slides = carousel.querySelectorAll('.testimonial-large');
            const dots = carousel.querySelectorAll('.testimonial-dot');
            if (slides.length < 2) return;
            let current = 0;
            let timer = null;

            function show(index) {
                slides.forEach(function (s, i) { s.classList.toggle('active', i === index); });
                dots.forEach(function (d, i) { d.classList.toggle('active', i === index); });
                current = index;
            }
            function next() { show((current + 1) % slides.length); }
            function startAuto() {
                stopAuto();
                timer = setInterval(next, 6000);
            }
            function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }

            dots.forEach(function (dot, i) {
                dot.addEventListener('click', function () {
                    show(i);
                    startAuto();
                });
            });

            // Пауза при наведении
            carousel.addEventListener('mouseenter', stopAuto);
            carousel.addEventListener('mouseleave', startAuto);

            startAuto();
        });
    }

    // ===== Custom cursor (точка + кольцо) =====
    function initCustomCursor() {
        const htmlEl = document.documentElement;
        if (htmlEl.dataset.cursor !== 'dot') return;
        if (!window.matchMedia('(pointer: fine)').matches) return;

        const dot = document.querySelector('.custom-cursor-dot');
        const ring = document.querySelector('.custom-cursor-ring');
        if (!dot || !ring) return;

        let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
        let ringX = mouseX, ringY = mouseY;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX; mouseY = e.clientY;
            dot.style.transform = 'translate(' + (mouseX - 4) + 'px, ' + (mouseY - 4) + 'px)';
        });

        function animate() {
            ringX += (mouseX - ringX) * 0.18;
            ringY += (mouseY - ringY) * 0.18;
            ring.style.transform = 'translate(' + (ringX - 18) + 'px, ' + (ringY - 18) + 'px)';
            requestAnimationFrame(animate);
        }
        animate();

        // Magnetic эффект и подсветка при наведении на интерактив
        const interactive = 'a, button, [role="button"], input, textarea, select, label, [data-magnetic]';
        document.querySelectorAll(interactive).forEach(function (el) {
            el.setAttribute('data-magnetic', '');
            el.addEventListener('mouseenter', function () {
                ring.classList.add('is-hovering');
                dot.classList.add('is-hovering');
            });
            el.addEventListener('mouseleave', function () {
                ring.classList.remove('is-hovering');
                dot.classList.remove('is-hovering');
                el.style.transform = '';
            });
            el.addEventListener('mousemove', function (e) {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                el.style.transform = 'translate(' + (x * 0.25) + 'px, ' + (y * 0.25) + 'px)';
            });
        });

        // Скрываем на полях ввода (там нужен системный курсор)
        document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="url"], input[type="number"], textarea').forEach(function (el) {
            el.addEventListener('focus', function () { dot.style.opacity = '0'; ring.style.opacity = '0'; });
            el.addEventListener('blur', function () { dot.style.opacity = ''; ring.style.opacity = ''; });
        });
    }

    // ===== Светящийся след за курсором =====
    function initCursorGlow() {
        if (document.documentElement.dataset.cursor !== 'glow') return;
        if (!window.matchMedia('(pointer: fine)').matches) return;
        const glow = document.querySelector('.cursor-glow');
        if (!glow) return;
        let x = window.innerWidth / 2, y = window.innerHeight / 2;
        let tx = x, ty = y;
        document.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; });
        function animate() {
            x += (tx - x) * 0.12; y += (ty - y) * 0.12;
            glow.style.transform = 'translate(' + (x - 150) + 'px, ' + (y - 150) + 'px)';
            requestAnimationFrame(animate);
        }
        animate();
    }

    // ===== 3D tilt-эффект =====
    function init3DTilt() {
        if (document.documentElement.dataset.hover !== 'tilt') return;
        const cards = document.querySelectorAll('.service-card, .feature-item, .pricing-card, .team-member, .testimonial-card, .award-card, .location-card, .process-step, .service-numbered-card, .team-detailed-card');
        cards.forEach(function (card) {
            card.setAttribute('data-tilt', '');
            card.addEventListener('mousemove', function (e) {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.setProperty('--tilt-ry', (x * 8) + 'deg');
                card.style.setProperty('--tilt-rx', (-y * 8) + 'deg');
            });
            card.addEventListener('mouseleave', function () {
                card.style.setProperty('--tilt-ry', '0deg');
                card.style.setProperty('--tilt-rx', '0deg');
            });
        });
    }

    // ===== Parallax для hero =====
    function initHeroParallax() {
        if (document.documentElement.dataset.parallax !== 'on') return;
        const hero = document.querySelector('.hero-section');
        if (!hero) return;
        hero.setAttribute('data-parallax', '');
        const blobs = hero.querySelectorAll('.blob, .hero-visual-shape');
        if (!blobs.length) return;
        let ticking = false;
        window.addEventListener('scroll', function () {
            if (!ticking) {
                requestAnimationFrame(function () {
                    const y = window.scrollY;
                    blobs.forEach(function (b, i) {
                        const speed = (i + 1) * 0.15;
                        b.style.transform = 'translateY(' + (y * speed) + 'px)';
                    });
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // ===== Частицы =====
    function initParticles() {
        const canvas = document.getElementById('bg-particles-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const particles = [];
        const num = Math.min(80, Math.floor(window.innerWidth / 18));
        let color = getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim() || '#3498db';

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = Math.max(document.documentElement.scrollHeight, window.innerHeight);
        }
        resize();
        window.addEventListener('resize', resize);

        for (let i = 0; i < num; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                r: Math.random() * 2 + 1
            });
        }

        function tick() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(function (p) {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = color;
                ctx.globalAlpha = 0.35;
                ctx.fill();
            });
            requestAnimationFrame(tick);
        }
        tick();
    }

    // ===== Обратный отсчёт =====
    function initCountdown() {
        const blocks = document.querySelectorAll('[data-countdown]');
        if (!blocks.length) return;
        blocks.forEach(function (block) {
            const target = new Date(block.getAttribute('data-countdown')).getTime();
            const daysEl = block.querySelector('[data-countdown-days]');
            const hoursEl = block.querySelector('[data-countdown-hours]');
            const minutesEl = block.querySelector('[data-countdown-minutes]');
            const secondsEl = block.querySelector('[data-countdown-seconds]');
            if (!target || isNaN(target)) return;

            function pad(n) { return String(n).padStart(2, '0'); }

            function tick() {
                const diff = target - Date.now();
                if (diff <= 0) {
                    if (daysEl) daysEl.textContent = '00';
                    if (hoursEl) hoursEl.textContent = '00';
                    if (minutesEl) minutesEl.textContent = '00';
                    if (secondsEl) secondsEl.textContent = '00';
                    clearInterval(timer);
                    return;
                }
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((diff / (1000 * 60)) % 60);
                const seconds = Math.floor((diff / 1000) % 60);
                if (daysEl) daysEl.textContent = pad(days);
                if (hoursEl) hoursEl.textContent = pad(hours);
                if (minutesEl) minutesEl.textContent = pad(minutes);
                if (secondsEl) secondsEl.textContent = pad(seconds);
            }
            tick();
            const timer = setInterval(tick, 1000);
        });
    }

    // ===== Переключатель тарифов Месяц/Год (layout: toggle) =====
    function initPricingToggle() {
        document.querySelectorAll('[data-pricing-toggle]').forEach(function (switcher) {
            const btn = switcher.querySelector('.pricing-switch-btn');
            const section = switcher.closest('section');
            if (!btn || !section) return;
            const prices = section.querySelectorAll('[data-price-monthly]');

            function setPeriod(yearly) {
                btn.setAttribute('aria-checked', String(yearly));
                switcher.classList.toggle('is-yearly', yearly);
                prices.forEach(function (priceEl) {
                    const value = yearly ? priceEl.getAttribute('data-price-yearly') : priceEl.getAttribute('data-price-monthly');
                    const suffix = priceEl.querySelector('span');
                    priceEl.textContent = value || '';
                    if (suffix) priceEl.appendChild(suffix);
                });
            }

            btn.addEventListener('click', function () {
                setPeriod(btn.getAttribute('aria-checked') !== 'true');
            });
        });
    }

    // ===== Полоса прогресса прокрутки =====
    function initScrollProgress() {
        const bar = document.getElementById('scroll-progress');
        if (!bar) return;
        let ticking = false;
        function update() {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
            bar.style.width = progress + '%';
            ticking = false;
        }
        window.addEventListener('scroll', function () {
            if (!ticking) {
                requestAnimationFrame(update);
                ticking = true;
            }
        });
        update();
    }

    // ===== Cookie consent =====
    function initCookieConsent() {
        const banner = document.getElementById('cookie-consent');
        if (!banner) return;
        const STORAGE_KEY = 'cookieConsent';

        // Если выбор уже сделан — не показываем
        let stored = null;
        try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { /* приватный режим */ }
        if (stored === 'accept' || stored === 'decline') return;

        // Показываем баннер
        banner.hidden = false;

        function hide(choice) {
            try { localStorage.setItem(STORAGE_KEY, choice); } catch (e) { /* приватный режим */ }
            banner.hidden = true;
            // Уведомляем сторонние скрипты через CustomEvent
            try {
                document.dispatchEvent(new CustomEvent('cookieConsent', { detail: { choice: choice } }));
            } catch (e) { /* старые браузеры */ }
        }

        banner.querySelectorAll('[data-cookie-action]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                hide(this.dataset.cookieAction);
            });
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initThemeToggle();
        initSmoothScroll();
        initNavToggle();
        initForms();
        initRevealAnimations();
        initCounters();
        initTestimonialCarousels();
        initCustomCursor();
        initCursorGlow();
        init3DTilt();
        initHeroParallax();
        initParticles();
        initCookieConsent();
        initCountdown();
        initPricingToggle();
        initScrollProgress();
    });
})();
`;
}

module.exports = { generateJS };
