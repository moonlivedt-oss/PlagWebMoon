const { escapeHtml, escapeAttr } = require('../utils/escape');
const BACKGROUND_PRESETS = require('../data/backgroundPresets');

function parseVideoEmbedUrl(videoUrl) {
    if (!videoUrl) return '';
    const ytMatch = videoUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
    const vimeoMatch = videoUrl.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    return '';
}

function renderSection(section) {
    const html = renderSectionRaw(section);
    // Применяем индивидуальный фон секции, если задан
    const bg = section && section.background;
    if (bg && bg !== 'none' && BACKGROUND_PRESETS[bg]) {
        // Дописываем класс bg-* в первый <section ... class="..."> найденный
        return html.replace(/<section\s+class="([^"]*)"/, (match, classes) => {
            return `<section class="${classes} bg-${bg}"`;
        });
    }
    return html;
}

function renderSectionRaw(section) {
    const id = escapeHtml(section.id || '');
    const c = section.content || {};

    switch (section.type) {
        case 'hero': {
            const layout = section.layout || 'centered';
            const badgeHtml = c.badge ? `<span class="hero-badge">${escapeHtml(c.badge)}</span>` : '';
            const titleHtml = `<h1 class="hero-title">${escapeHtml(c.title || 'Добро пожаловать')}</h1>`;
            const subtitleHtml = `<p class="hero-subtitle">${escapeHtml(c.subtitle || 'Создайте что-то удивительное вместе с нами')}</p>`;
            const actionsHtml = `
                <div class="hero-actions">
                    ${c.buttonText ? `<button type="button" class="btn-primary">${escapeHtml(c.buttonText)}</button>` : '<button type="button" class="btn-primary">Начать</button>'}
                    ${c.buttonTextSecondary ? `<button type="button" class="btn-outline">${escapeHtml(c.buttonTextSecondary)}</button>` : ''}
                </div>`;

            if (layout === 'split-left' || layout === 'split-right') {
                const direction = layout === 'split-right' ? 'split-right' : 'split-left';
                return `
    <section class="hero-section hero-${direction}" id="${id}">
        <div class="hero-bg-effects" aria-hidden="true"><span class="blob blob-1"></span><span class="blob blob-2"></span></div>
        <div class="container">
            <div class="hero-split">
                <div class="hero-content">
                    ${badgeHtml}${titleHtml}${subtitleHtml}${actionsHtml}
                </div>
                <div class="hero-visual" aria-hidden="true">
                    <div class="hero-visual-shape hero-shape-1"></div>
                    <div class="hero-visual-shape hero-shape-2"></div>
                    <div class="hero-visual-shape hero-shape-3"></div>
                </div>
            </div>
        </div>
    </section>`;
            }

            if (layout === 'minimal') {
                return `
    <section class="hero-section hero-minimal" id="${id}">
        <div class="container">
            <div class="hero-content">
                ${badgeHtml}${titleHtml}${subtitleHtml}${actionsHtml}
            </div>
        </div>
    </section>`;
            }

            if (layout === 'video-bg') {
                const embedUrl = parseVideoEmbedUrl(c.videoUrl || '');
                return `
    <section class="hero-section hero-video-bg" id="${id}">
        <div class="hero-video-wrap" aria-hidden="true">
            ${embedUrl
                ? `<iframe src="${escapeAttr(embedUrl)}?autoplay=1&mute=1&loop=1&controls=0&background=1" frameborder="0" allow="autoplay; encrypted-media" tabindex="-1"></iframe>`
                : ''}
            <div class="hero-video-overlay"></div>
        </div>
        <div class="container">
            <div class="hero-content">
                ${badgeHtml}${titleHtml}${subtitleHtml}${actionsHtml}
            </div>
        </div>
    </section>`;
            }

            // centered (default)
            return `
    <section class="hero-section hero-centered" id="${id}">
        <div class="hero-bg-effects" aria-hidden="true"><span class="blob blob-1"></span><span class="blob blob-2"></span></div>
        <div class="container">
            <div class="hero-content">
                ${badgeHtml}${titleHtml}${subtitleHtml}${actionsHtml}
            </div>
        </div>
    </section>`;
        }

        case 'about': {
            const layout = section.layout || 'centered';
            const eyebrowHtml = c.eyebrow ? `<span class="eyebrow">${escapeHtml(c.eyebrow)}</span>` : '<span class="eyebrow">О нас</span>';
            const titleHtml = `<h2>${escapeHtml(c.title || 'Кто мы')}</h2>`;
            const text = c.content || 'Расскажите о себе или вашем проекте. Несколько предложений, которые объясняют, чем вы занимаетесь и почему это важно.';

            if (layout === 'two-column') {
                // Делим текст на 2 половины по предложениям
                const parts = String(text).split(/(?<=[.!?])\s+/);
                const mid = Math.ceil(parts.length / 2);
                const left = parts.slice(0, mid).join(' ');
                const right = parts.slice(mid).join(' ') || left;
                return `
    <section class="about-section about-two-column section-padded" id="${id}">
        <div class="container">
            <div class="about-grid">
                <div class="about-header-col">
                    ${eyebrowHtml}${titleHtml}
                </div>
                <div class="about-text-col">
                    <p class="about-text">${escapeHtml(left)}</p>
                    ${right && right !== left ? `<p class="about-text">${escapeHtml(right)}</p>` : ''}
                </div>
            </div>
        </div>
    </section>`;
            }

            if (layout === 'with-image') {
                return `
    <section class="about-section about-with-image section-padded" id="${id}">
        <div class="container">
            <div class="about-image-grid">
                <div class="about-image-side" aria-hidden="true">
                    <div class="about-image-placeholder">
                        <div class="about-image-shape"></div>
                    </div>
                </div>
                <div class="about-content-side">
                    <div class="section-header section-header-left">
                        ${eyebrowHtml}${titleHtml}
                    </div>
                    <p class="about-text">${escapeHtml(text)}</p>
                </div>
            </div>
        </div>
    </section>`;
            }

            // centered (default)
            return `
    <section class="about-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                ${eyebrowHtml}${titleHtml}
            </div>
            <p class="about-text">${escapeHtml(text)}</p>
        </div>
    </section>`;
        }

        case 'services': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { title: 'Услуга 1', description: 'Краткое описание первой услуги' },
                { title: 'Услуга 2', description: 'Краткое описание второй услуги' },
                { title: 'Услуга 3', description: 'Краткое описание третьей услуги' }
            ];
            const icons = ['💎','🚀','⚡','🎯','🔥','✨','🌟','💡'];
            const layout = section.layout || 'cards-grid';

            if (layout === 'list-icons') {
                return `
    <section class="services-section services-list section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Что мы делаем</span>
                <h2>${escapeHtml(c.title || 'Наши услуги')}</h2>
            </div>
            <div class="services-icon-list">
                ${items.map((s, i) => `
                <article class="service-list-item reveal">
                    <div class="service-list-icon" aria-hidden="true">${icons[i % icons.length]}</div>
                    <div class="service-list-body">
                        <h3>${escapeHtml(typeof s === 'string' ? s : s.title)}</h3>
                        <p>${escapeHtml(typeof s === 'string' ? 'Описание услуги' : (s.description || ''))}</p>
                    </div>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
            }

            if (layout === 'numbered') {
                return `
    <section class="services-section services-numbered section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Что мы делаем</span>
                <h2>${escapeHtml(c.title || 'Наши услуги')}</h2>
            </div>
            <div class="services-numbered-grid">
                ${items.map((s, i) => `
                <article class="service-numbered-card reveal">
                    <div class="service-number">${String(i + 1).padStart(2, '0')}</div>
                    <h3>${escapeHtml(typeof s === 'string' ? s : s.title)}</h3>
                    <p>${escapeHtml(typeof s === 'string' ? 'Описание услуги' : (s.description || ''))}</p>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
            }

            if (layout === 'compact') {
                return `
    <section class="services-section services-compact section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Что мы делаем</span>
                <h2>${escapeHtml(c.title || 'Наши услуги')}</h2>
            </div>
            <div class="services-compact-grid">
                ${items.map((s, i) => `
                <article class="service-compact-tile reveal">
                    <span class="service-compact-icon" aria-hidden="true">${icons[i % icons.length]}</span>
                    <h3>${escapeHtml(typeof s === 'string' ? s : s.title)}</h3>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
            }

            // cards-grid (default)
            return `
    <section class="services-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Что мы делаем</span>
                <h2>${escapeHtml(c.title || 'Наши услуги')}</h2>
            </div>
            <div class="services-grid">
                ${items.map((s, i) => `
                <article class="service-card reveal">
                    <div class="service-icon" aria-hidden="true">${icons[i % icons.length]}</div>
                    <h3>${escapeHtml(typeof s === 'string' ? s : s.title)}</h3>
                    <p>${escapeHtml(typeof s === 'string' ? 'Описание услуги' : (s.description || ''))}</p>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'features': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { icon: '🚀', title: 'Быстро', description: 'Молниеносная скорость работы' },
                { icon: '🔒', title: 'Безопасно', description: 'Надёжная защита данных' },
                { icon: '💡', title: 'Просто', description: 'Интуитивный интерфейс' },
                { icon: '📱', title: 'Мобильно', description: 'Работает на всех устройствах' },
                { icon: '⚡', title: 'Мощно', description: 'Продвинутые функции' },
                { icon: '🎨', title: 'Красиво', description: 'Современный дизайн' }
            ];
            const layout = section.layout || 'grid';

            if (layout === 'alternating') {
                return `
    <section class="features-section features-alternating section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Возможности</span>
                <h2>${escapeHtml(c.title || 'Что вы получите')}</h2>
            </div>
            <div class="features-alternating-list">
                ${items.map((item, i) => `
                <article class="feature-alt-row reveal" data-side="${i % 2 === 0 ? 'left' : 'right'}">
                    <div class="feature-alt-visual" aria-hidden="true">
                        <span class="feature-alt-icon">${escapeHtml(item.icon || '✨')}</span>
                    </div>
                    <div class="feature-alt-body">
                        <h3>${escapeHtml(item.title || 'Заголовок')}</h3>
                        <p>${escapeHtml(item.description || 'Описание')}</p>
                    </div>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
            }

            if (layout === 'icon-list') {
                return `
    <section class="features-section features-icon-list section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Возможности</span>
                <h2>${escapeHtml(c.title || 'Что вы получите')}</h2>
            </div>
            <ul class="features-inline-list">
                ${items.map(item => `
                <li class="feature-inline-item reveal">
                    <span class="feature-inline-icon" aria-hidden="true">${escapeHtml(item.icon || '✨')}</span>
                    <div>
                        <strong>${escapeHtml(item.title || 'Заголовок')}</strong>
                        <span>${escapeHtml(item.description || 'Описание')}</span>
                    </div>
                </li>`).join('')}
            </ul>
        </div>
    </section>`;
            }

            // grid (default)
            return `
    <section class="features-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Возможности</span>
                <h2>${escapeHtml(c.title || 'Что вы получите')}</h2>
            </div>
            <div class="features-grid">
                ${items.map(item => `
                <article class="feature-item reveal">
                    <div class="feature-icon" aria-hidden="true">${escapeHtml(item.icon || '✨')}</div>
                    <h3>${escapeHtml(item.title || 'Заголовок')}</h3>
                    <p>${escapeHtml(item.description || 'Описание')}</p>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'gallery': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : Array.from({length: 6}, (_, i) => ({ label: `Изображение ${i+1}` }));
            const layout = section.layout || 'grid';

            if (layout === 'masonry') {
                return `
    <section class="gallery-section gallery-masonry section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Портфолио</span>
                <h2>${escapeHtml(c.title || 'Галерея')}</h2>
            </div>
            <div class="gallery-masonry-grid">
                ${items.map((item, i) => `
                <figure class="gallery-masonry-item reveal" data-span="${(i % 5 === 0 || i % 5 === 3) ? 'tall' : 'normal'}">
                    ${item.url ? `<img src="${escapeAttr(item.url)}" alt="${escapeAttr(item.label || '')}" loading="lazy">` : `<div class="gallery-placeholder">${escapeHtml(item.label || 'Изображение')}</div>`}
                </figure>`).join('')}
            </div>
        </div>
    </section>`;
            }

            if (layout === 'showcase') {
                const first = items[0];
                const rest = items.slice(1);
                return `
    <section class="gallery-section gallery-showcase section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Портфолио</span>
                <h2>${escapeHtml(c.title || 'Галерея')}</h2>
            </div>
            <div class="gallery-showcase-grid">
                <figure class="gallery-showcase-hero reveal">
                    ${first.url ? `<img src="${escapeAttr(first.url)}" alt="${escapeAttr(first.label || '')}" loading="lazy">` : `<div class="gallery-placeholder">${escapeHtml(first.label || 'Изображение')}</div>`}
                </figure>
                <div class="gallery-showcase-thumbs">
                    ${rest.map(item => `
                    <figure class="gallery-showcase-thumb reveal">
                        ${item.url ? `<img src="${escapeAttr(item.url)}" alt="${escapeAttr(item.label || '')}" loading="lazy">` : `<div class="gallery-placeholder">${escapeHtml(item.label || 'Изображение')}</div>`}
                    </figure>`).join('')}
                </div>
            </div>
        </div>
    </section>`;
            }

            // grid (default)
            return `
    <section class="gallery-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Портфолио</span>
                <h2>${escapeHtml(c.title || 'Галерея')}</h2>
            </div>
            <div class="gallery-grid">
                ${items.map(item => `
                <figure class="gallery-item reveal">
                    ${item.url ? `<img src="${escapeAttr(item.url)}" alt="${escapeAttr(item.label || '')}" loading="lazy">` : `<div class="gallery-placeholder">${escapeHtml(item.label || 'Изображение')}</div>`}
                </figure>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'testimonials': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { text: 'Отличный сервис! Рекомендую всем.', name: 'Иван Иванов', role: 'CEO, Компания' },
                { text: 'Профессиональный подход и качественная работа.', name: 'Мария Петрова', role: 'Директор, Бизнес' },
                { text: 'Превзошли все ожидания! Спасибо команде.', name: 'Алексей Сидоров', role: 'Основатель, Стартап' }
            ];
            const layout = section.layout || 'grid';

            if (layout === 'single-large') {
                return `
    <section class="testimonials-section testimonials-single section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Отзывы клиентов</span>
                <h2>${escapeHtml(c.title || 'Что говорят о нас')}</h2>
            </div>
            <div class="testimonial-carousel" data-testimonial-carousel>
                ${items.map((t, i) => `
                <article class="testimonial-large reveal${i === 0 ? ' active' : ''}" data-slide="${i}">
                    <div class="testimonial-large-quote" aria-hidden="true">"</div>
                    <p class="testimonial-large-text">${escapeHtml(t.text || '')}</p>
                    <div class="testimonial-large-author">
                        <div class="testimonial-large-avatar" aria-hidden="true">${escapeHtml((t.name || '?').charAt(0))}</div>
                        <div>
                            <strong>${escapeHtml(t.name || '')}</strong>
                            <span>${escapeHtml(t.role || '')}</span>
                        </div>
                    </div>
                </article>`).join('')}
                ${items.length > 1 ? `
                <div class="testimonial-dots" role="tablist">
                    ${items.map((_, i) => `<button type="button" class="testimonial-dot${i === 0 ? ' active' : ''}" data-dot="${i}" aria-label="Слайд ${i + 1}"></button>`).join('')}
                </div>` : ''}
            </div>
        </div>
    </section>`;
            }

            if (layout === 'compact') {
                return `
    <section class="testimonials-section testimonials-compact section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Отзывы клиентов</span>
                <h2>${escapeHtml(c.title || 'Что говорят о нас')}</h2>
            </div>
            <div class="testimonials-compact-grid">
                ${items.map(t => `
                <article class="testimonial-compact reveal">
                    <p class="testimonial-text">"${escapeHtml(t.text || '')}"</p>
                    <div class="testimonial-author">
                        <strong>${escapeHtml(t.name || '')}</strong>
                        <span>${escapeHtml(t.role || '')}</span>
                    </div>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
            }

            // grid (default)
            return `
    <section class="testimonials-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Отзывы клиентов</span>
                <h2>${escapeHtml(c.title || 'Что говорят о нас')}</h2>
            </div>
            <div class="testimonials-grid">
                ${items.map(t => `
                <article class="testimonial-card reveal">
                    <div class="testimonial-quote" aria-hidden="true">"</div>
                    <p class="testimonial-text">${escapeHtml(t.text || '')}</p>
                    <div class="testimonial-author">
                        <strong>${escapeHtml(t.name || '')}</strong>
                        <span>${escapeHtml(t.role || '')}</span>
                    </div>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'team': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { name: 'Анна Смирнова', role: 'Дизайнер', bio: 'Создаёт визуальные истории' },
                { name: 'Дмитрий Волков', role: 'Разработчик', bio: 'Превращает идеи в код' },
                { name: 'Екатерина Морозова', role: 'Менеджер', bio: 'Делает всё возможное и невозможное' }
            ];
            const layout = section.layout || 'grid';

            if (layout === 'cards-detailed') {
                return `
    <section class="team-section team-detailed section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Команда</span>
                <h2>${escapeHtml(c.title || 'Кто за этим стоит')}</h2>
            </div>
            <div class="team-detailed-grid">
                ${items.map(m => `
                <article class="team-detailed-card reveal">
                    <div class="team-detailed-photo" aria-hidden="true">${escapeHtml((m.name || '?').charAt(0))}</div>
                    <div class="team-detailed-body">
                        <h3>${escapeHtml(m.name || '')}</h3>
                        <p class="member-role">${escapeHtml(m.role || '')}</p>
                        <p class="member-bio">${escapeHtml(m.bio || '')}</p>
                    </div>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
            }

            if (layout === 'compact-row') {
                return `
    <section class="team-section team-compact section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Команда</span>
                <h2>${escapeHtml(c.title || 'Кто за этим стоит')}</h2>
            </div>
            <div class="team-compact-row">
                ${items.map(m => `
                <div class="team-compact-item reveal">
                    <div class="team-compact-photo" aria-hidden="true">${escapeHtml((m.name || '?').charAt(0))}</div>
                    <strong>${escapeHtml(m.name || '')}</strong>
                    <span>${escapeHtml(m.role || '')}</span>
                </div>`).join('')}
            </div>
        </div>
    </section>`;
            }

            // grid (default)
            return `
    <section class="team-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Команда</span>
                <h2>${escapeHtml(c.title || 'Кто за этим стоит')}</h2>
            </div>
            <div class="team-grid">
                ${items.map(m => `
                <article class="team-member reveal">
                    <div class="member-photo" aria-hidden="true">${escapeHtml((m.name || '?').charAt(0))}</div>
                    <h3>${escapeHtml(m.name || '')}</h3>
                    <p class="member-role">${escapeHtml(m.role || '')}</p>
                    <p class="member-bio">${escapeHtml(m.bio || '')}</p>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'stats': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { value: 1000, label: 'Клиентов', suffix: '+' },
                { value: 50, label: 'Проектов', suffix: '+' },
                { value: 99, label: 'Удовлетворённость', suffix: '%' },
                { value: '24/7', label: 'Поддержка', suffix: '' }
            ];
            return `
    <section class="stats-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <h2>${escapeHtml(c.title || 'Цифры говорят за нас')}</h2>
            </div>
            <div class="stats-grid">
                ${items.map(s => {
                    const isNumeric = typeof s.value === 'number' || /^\d+$/.test(String(s.value));
                    if (isNumeric) {
                        return `<div class="stat-item"><div class="stat-number" data-target="${escapeAttr(s.value)}" data-suffix="${escapeAttr(s.suffix || '')}">0</div><div class="stat-label">${escapeHtml(s.label || '')}</div></div>`;
                    }
                    return `<div class="stat-item"><div class="stat-number">${escapeHtml(s.value)}</div><div class="stat-label">${escapeHtml(s.label || '')}</div></div>`;
                }).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'faq': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { question: 'Как начать работу?', answer: 'Просто зарегистрируйтесь и следуйте инструкциям на экране.' },
                { question: 'Какие способы оплаты доступны?', answer: 'Мы принимаем все основные кредитные карты и PayPal.' },
                { question: 'Можно ли отменить подписку?', answer: 'Да, вы можете отменить подписку в любое время.' },
                { question: 'Есть ли техническая поддержка?', answer: 'Да, наша команда поддержки доступна 24/7 для помощи.' }
            ];
            return `
    <section class="faq-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">FAQ</span>
                <h2>${escapeHtml(c.title || 'Частые вопросы')}</h2>
            </div>
            <div class="faq-list">
                ${items.map(f => `
                <details class="faq-item">
                    <summary class="faq-question">${escapeHtml(f.question || '')}</summary>
                    <div class="faq-answer">${escapeHtml(f.answer || '')}</div>
                </details>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'pricing': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { name: 'Базовый', price: '$9', period: '/месяц', features: ['Функция 1', 'Функция 2', 'Функция 3'], featured: false },
                { name: 'Профессиональный', price: '$29', period: '/месяц', features: ['Всё из Базового', 'Функция 4', 'Функция 5', 'Функция 6'], featured: true },
                { name: 'Корпоративный', price: '$99', period: '/месяц', features: ['Всё из Pro', 'Функция 7', 'Функция 8', 'Приоритетная поддержка'], featured: false }
            ];
            const layout = section.layout || 'cards';
            // Нормализация features: может прийти строкой с \n
            const normFeatures = (f) => {
                if (Array.isArray(f)) return f;
                if (typeof f === 'string') return f.split('\n').map(x => x.trim()).filter(Boolean);
                return [];
            };

            if (layout === 'minimal') {
                return `
    <section class="pricing-section pricing-minimal section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Тарифы</span>
                <h2>${escapeHtml(c.title || 'Выберите свой план')}</h2>
            </div>
            <div class="pricing-minimal-grid">
                ${items.map(p => `
                <article class="pricing-minimal-card reveal${p.featured ? ' featured' : ''}">
                    ${p.featured ? '<div class="badge">Рекомендуем</div>' : ''}
                    <h3>${escapeHtml(p.name || '')}</h3>
                    <div class="price-minimal">${escapeHtml(p.price || '')}<span>${escapeHtml(p.period || '')}</span></div>
                    <ul class="features-minimal">
                        ${normFeatures(p.features).map(f => `<li>${escapeHtml(f)}</li>`).join('')}
                    </ul>
                    <button type="button" class="btn-${p.featured ? 'primary' : 'outline'} full-width">Выбрать</button>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
            }

            if (layout === 'comparison') {
                // Собираем все возможные фичи
                const allFeatures = [];
                items.forEach(p => normFeatures(p.features).forEach(f => {
                    if (!allFeatures.includes(f)) allFeatures.push(f);
                }));
                return `
    <section class="pricing-section pricing-comparison section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Тарифы</span>
                <h2>${escapeHtml(c.title || 'Сравните планы')}</h2>
            </div>
            <div class="pricing-table-wrap">
                <table class="pricing-table">
                    <thead>
                        <tr>
                            <th></th>
                            ${items.map(p => `<th class="${p.featured ? 'featured-col' : ''}">
                                ${p.featured ? '<div class="badge">Популярный</div>' : ''}
                                <div class="pricing-table-name">${escapeHtml(p.name || '')}</div>
                                <div class="pricing-table-price">${escapeHtml(p.price || '')}<span>${escapeHtml(p.period || '')}</span></div>
                            </th>`).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${allFeatures.map(feat => `
                        <tr>
                            <td class="feature-name">${escapeHtml(feat)}</td>
                            ${items.map(p => {
                                const has = normFeatures(p.features).includes(feat);
                                return `<td class="${p.featured ? 'featured-col' : ''}">${has ? '<span class="check">✓</span>' : '<span class="dash">—</span>'}</td>`;
                            }).join('')}
                        </tr>`).join('')}
                        <tr>
                            <td></td>
                            ${items.map(p => `<td class="${p.featured ? 'featured-col' : ''}"><button type="button" class="btn-${p.featured ? 'primary' : 'outline'}">Выбрать</button></td>`).join('')}
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </section>`;
            }

            if (layout === 'toggle') {
                return `
    <section class="pricing-section pricing-toggle section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Тарифы</span>
                <h2>${escapeHtml(c.title || 'Выберите свой план')}</h2>
            </div>
            <div class="pricing-period-switch" data-pricing-toggle>
                <span class="pricing-period-label" data-period-label="monthly">Помесячно</span>
                <button type="button" class="pricing-switch-btn" role="switch" aria-checked="false" aria-label="Переключить период оплаты"><span class="pricing-switch-knob"></span></button>
                <span class="pricing-period-label" data-period-label="yearly">Ежегодно <small>(выгоднее)</small></span>
            </div>
            <div class="pricing-grid">
                ${items.map(p => `
                <article class="pricing-card reveal${p.featured ? ' featured' : ''}">
                    ${p.featured ? '<div class="badge">Популярный</div>' : ''}
                    <h3>${escapeHtml(p.name || '')}</h3>
                    <div class="price" data-price-monthly="${escapeAttr(p.price || '')}" data-price-yearly="${escapeAttr(p.priceYearly || p.price || '')}">${escapeHtml(p.price || '')}<span>${escapeHtml(p.period || '')}</span></div>
                    <ul class="features">
                        ${normFeatures(p.features).map(f => `<li>${escapeHtml(f)}</li>`).join('')}
                    </ul>
                    <button type="button" class="btn-primary full-width">Выбрать</button>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
            }

            // cards (default)
            return `
    <section class="pricing-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Тарифы</span>
                <h2>${escapeHtml(c.title || 'Выберите свой план')}</h2>
            </div>
            <div class="pricing-grid">
                ${items.map(p => `
                <article class="pricing-card reveal${p.featured ? ' featured' : ''}">
                    ${p.featured ? '<div class="badge">Популярный</div>' : ''}
                    <h3>${escapeHtml(p.name || '')}</h3>
                    <div class="price">${escapeHtml(p.price || '')}<span>${escapeHtml(p.period || '')}</span></div>
                    <ul class="features">
                        ${normFeatures(p.features).map(f => `<li>${escapeHtml(f)}</li>`).join('')}
                    </ul>
                    <button type="button" class="btn-primary full-width">Выбрать</button>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'cta': {
            const layout = section.layout || 'centered';

            if (layout === 'split') {
                return `
    <section class="cta-section cta-split" id="${id}">
        <div class="container">
            <div class="cta-split-grid">
                <div class="cta-split-text">
                    <h2>${escapeHtml(c.title || 'Готовы начать?')}</h2>
                    <p class="cta-text">${escapeHtml(c.subtitle || 'Присоединяйтесь к тысячам довольных клиентов уже сегодня')}</p>
                </div>
                <div class="cta-split-actions">
                    <button type="button" class="btn-accent">${escapeHtml(c.buttonText || 'Начать бесплатно')}</button>
                    ${c.buttonTextSecondary ? `<button type="button" class="btn-light">${escapeHtml(c.buttonTextSecondary)}</button>` : ''}
                </div>
            </div>
        </div>
    </section>`;
            }

            if (layout === 'banner') {
                return `
    <section class="cta-section cta-banner" id="${id}">
        <div class="container">
            <div class="cta-banner-wrap">
                <div class="cta-banner-text">
                    <h2>${escapeHtml(c.title || 'Готовы начать?')}</h2>
                    ${c.subtitle ? `<p>${escapeHtml(c.subtitle)}</p>` : ''}
                </div>
                <button type="button" class="btn-accent">${escapeHtml(c.buttonText || 'Начать')}</button>
            </div>
        </div>
    </section>`;
            }

            // centered (default)
            return `
    <section class="cta-section" id="${id}">
        <div class="container">
            <h2>${escapeHtml(c.title || 'Готовы начать?')}</h2>
            <p class="cta-text">${escapeHtml(c.subtitle || 'Присоединяйтесь к тысячам довольных клиентов уже сегодня')}</p>
            <div class="cta-buttons">
                <button type="button" class="btn-accent">${escapeHtml(c.buttonText || 'Начать бесплатно')}</button>
                <button type="button" class="btn-light">${escapeHtml(c.buttonTextSecondary || 'Узнать больше')}</button>
            </div>
        </div>
    </section>`;
        }

        case 'contact':
            return `
    <section class="contact-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Контакты</span>
                <h2>${escapeHtml(c.title || 'Свяжитесь с нами')}</h2>
            </div>
            <form class="contact-form" novalidate${c.recipientEmail ? ` data-recipient="${escapeAttr(c.recipientEmail)}"` : ''}>
                <label class="sr-only" for="contact-name">Имя</label>
                <input id="contact-name" name="name" type="text" placeholder="Ваше имя" required>
                <label class="sr-only" for="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" placeholder="Email" required>
                <label class="sr-only" for="contact-message">Сообщение</label>
                <textarea id="contact-message" name="message" placeholder="Сообщение" rows="5" required></textarea>
                <button type="submit" class="btn-primary full-width">Отправить</button>
            </form>
        </div>
    </section>`;

        // ===== НОВЫЕ СЕКЦИИ =====

        case 'video': {
            const videoUrl = c.videoUrl || '';
            const embedUrl = parseVideoEmbedUrl(videoUrl);

            return `
    <section class="video-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Видео</span>
                <h2>${escapeHtml(c.title || 'Посмотрите видео')}</h2>
                ${c.subtitle ? `<p class="section-subtitle">${escapeHtml(c.subtitle)}</p>` : ''}
            </div>
            <div class="video-wrapper">
                ${embedUrl
                    ? `<iframe src="${escapeAttr(embedUrl)}" title="${escapeAttr(c.title || 'Видео')}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`
                    : `<div class="video-placeholder"><div class="play-icon" aria-hidden="true">▶</div><p>Видео будет здесь</p><small>Укажите ссылку на YouTube или Vimeo</small></div>`
                }
            </div>
        </div>
    </section>`;
        }

        case 'blog': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { title: 'Первый шаг к успеху', excerpt: 'Краткое описание статьи, которое заинтересует читателя и побудит прочитать полностью.', date: '12 мая 2026', category: 'Бизнес' },
                { title: 'Тренды дизайна', excerpt: 'Что будет популярно в этом году и как использовать это в своих проектах.', date: '8 мая 2026', category: 'Дизайн' },
                { title: 'Полезные инструменты', excerpt: 'Подборка инструментов, которые сэкономят вам часы работы каждую неделю.', date: '1 мая 2026', category: 'Гайды' }
            ];
            return `
    <section class="blog-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Блог</span>
                <h2>${escapeHtml(c.title || 'Последние статьи')}</h2>
            </div>
            <div class="blog-grid">
                ${items.map(post => `
                <article class="blog-card reveal">
                    <div class="blog-cover" aria-hidden="true">
                        <div class="blog-cover-gradient"></div>
                        ${post.category ? `<span class="blog-category">${escapeHtml(post.category)}</span>` : ''}
                    </div>
                    <div class="blog-body">
                        ${post.date ? `<time class="blog-date">${escapeHtml(post.date)}</time>` : ''}
                        <h3>${escapeHtml(post.title || '')}</h3>
                        <p>${escapeHtml(post.excerpt || '')}</p>
                        <a href="#" class="blog-link">Читать дальше →</a>
                    </div>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'timeline': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { date: '2022', title: 'Основание', description: 'Идея превратилась в проект' },
                { date: '2023', title: 'Первые клиенты', description: 'Мы помогли первой сотне клиентов' },
                { date: '2024', title: 'Расширение', description: 'Открыли новые направления' },
                { date: '2025', title: 'Признание', description: 'Получили награды индустрии' },
                { date: '2026', title: 'Будущее', description: 'Продолжаем расти и улучшаться' }
            ];
            return `
    <section class="timeline-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Наш путь</span>
                <h2>${escapeHtml(c.title || 'История компании')}</h2>
            </div>
            <div class="timeline">
                ${items.map((item, i) => `
                <div class="timeline-item reveal" data-side="${i % 2 === 0 ? 'left' : 'right'}">
                    <div class="timeline-dot" aria-hidden="true"></div>
                    <div class="timeline-content">
                        <div class="timeline-date">${escapeHtml(item.date || '')}</div>
                        <h3>${escapeHtml(item.title || '')}</h3>
                        <p>${escapeHtml(item.description || '')}</p>
                    </div>
                </div>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'form': {
            // Настраиваемая форма с произвольными полями
            const fields = Array.isArray(c.fields) && c.fields.length > 0 ? c.fields : [
                { name: 'name', label: 'Имя', type: 'text', required: true, placeholder: 'Ваше имя' },
                { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'you@example.com' },
                { name: 'phone', label: 'Телефон', type: 'tel', required: false, placeholder: '+7 ___ ___ __ __' },
                { name: 'message', label: 'Сообщение', type: 'textarea', required: true, placeholder: 'Расскажите подробнее' }
            ];
            // Нормализуем options: строка с \n → массив, иначе используем как есть
            const normOpts = (opts) => {
                if (Array.isArray(opts)) return opts;
                if (typeof opts === 'string') return opts.split('\n').map(o => o.trim()).filter(Boolean);
                return [];
            };
            const renderField = (f, i) => {
                const fieldId = `form-${id}-field-${i}`;
                const name = escapeAttr(f.name || ('field_' + i));
                const reqAttr = f.required ? 'required' : '';
                const reqMark = f.required ? '<span class="req">*</span>' : '';
                const label = escapeHtml(f.label || '');
                const placeholder = escapeAttr(f.placeholder || '');
                const errorMsg = escapeAttr(f.errorMessage || '');
                const pattern = f.pattern ? `pattern="${escapeAttr(f.pattern)}"` : '';
                const min = (f.min !== undefined && f.min !== '') ? `min="${escapeAttr(f.min)}"` : '';
                const max = (f.max !== undefined && f.max !== '') ? `max="${escapeAttr(f.max)}"` : '';
                const step = (f.step !== undefined && f.step !== '') ? `step="${escapeAttr(f.step)}"` : '';
                const minLen = (f.type === 'text' || f.type === 'textarea') && (f.min !== undefined && f.min !== '') ? `minlength="${escapeAttr(f.min)}"` : '';
                const maxLen = (f.type === 'text' || f.type === 'textarea') && (f.max !== undefined && f.max !== '') ? `maxlength="${escapeAttr(f.max)}"` : '';
                const errAttr = errorMsg ? `data-error="${errorMsg}"` : '';

                // textarea
                if (f.type === 'textarea') {
                    return `<div class="form-field"><label for="${fieldId}">${label} ${reqMark}</label><textarea id="${fieldId}" name="${name}" placeholder="${placeholder}" rows="4" ${reqAttr} ${minLen} ${maxLen} ${errAttr}></textarea></div>`;
                }
                // select
                if (f.type === 'select') {
                    const opts = normOpts(f.options);
                    return `<div class="form-field"><label for="${fieldId}">${label} ${reqMark}</label><select id="${fieldId}" name="${name}" ${reqAttr} ${errAttr}>${f.placeholder ? `<option value="">${placeholder}</option>` : ''}${opts.map(o => `<option value="${escapeAttr(o)}">${escapeHtml(o)}</option>`).join('')}</select></div>`;
                }
                // radio
                if (f.type === 'radio') {
                    const opts = normOpts(f.options);
                    if (opts.length === 0) return '';
                    return `<fieldset class="form-field form-field-group"><legend>${label} ${reqMark}</legend>${opts.map((o, j) => `<label class="form-option"><input type="radio" name="${name}" value="${escapeAttr(o)}" ${j === 0 && f.required ? 'required' : ''}><span>${escapeHtml(o)}</span></label>`).join('')}</fieldset>`;
                }
                // checkboxes (множественный выбор)
                if (f.type === 'checkboxes') {
                    const opts = normOpts(f.options);
                    if (opts.length === 0) return '';
                    return `<fieldset class="form-field form-field-group"><legend>${label} ${reqMark}</legend>${opts.map((o, j) => `<label class="form-option"><input type="checkbox" name="${name}[]" value="${escapeAttr(o)}"><span>${escapeHtml(o)}</span></label>`).join('')}</fieldset>`;
                }
                // checkbox (одиночный — согласие)
                if (f.type === 'checkbox') {
                    return `<div class="form-field form-field-checkbox-single"><label class="form-option"><input type="checkbox" id="${fieldId}" name="${name}" value="1" ${reqAttr} ${errAttr}><span>${label} ${reqMark}</span></label></div>`;
                }
                // range (слайдер)
                if (f.type === 'range') {
                    const rMin = (f.min !== undefined && f.min !== '') ? f.min : 0;
                    const rMax = (f.max !== undefined && f.max !== '') ? f.max : 100;
                    const rStep = (f.step !== undefined && f.step !== '') ? f.step : 1;
                    const rVal = Math.floor((Number(rMin) + Number(rMax)) / 2);
                    return `<div class="form-field"><label for="${fieldId}">${label} ${reqMark} <output class="range-output" data-for="${fieldId}">${rVal}</output></label><input id="${fieldId}" name="${name}" type="range" min="${escapeAttr(rMin)}" max="${escapeAttr(rMax)}" step="${escapeAttr(rStep)}" value="${rVal}" ${reqAttr}></div>`;
                }
                // rating (звёзды)
                if (f.type === 'rating') {
                    const stars = parseInt(f.max, 10) || 5;
                    let starsHtml = '';
                    for (let s = stars; s >= 1; s--) {
                        starsHtml += `<input type="radio" id="${fieldId}-${s}" name="${name}" value="${s}" ${reqAttr && s === stars ? 'required' : ''}><label for="${fieldId}-${s}" aria-label="${s} из ${stars}">★</label>`;
                    }
                    return `<div class="form-field"><label class="form-field-label">${label} ${reqMark}</label><div class="rating-stars">${starsHtml}</div></div>`;
                }
                // file
                if (f.type === 'file') {
                    return `<div class="form-field"><label for="${fieldId}">${label} ${reqMark}</label><input id="${fieldId}" name="${name}" type="file" ${f.accept ? `accept="${escapeAttr(f.accept)}"` : ''} ${reqAttr} ${errAttr}></div>`;
                }
                // date / time / number / text / email / tel / url
                const inputType = f.type || 'text';
                return `<div class="form-field"><label for="${fieldId}">${label} ${reqMark}</label><input id="${fieldId}" name="${name}" type="${escapeAttr(inputType)}" placeholder="${placeholder}" ${reqAttr} ${pattern} ${min} ${max} ${step} ${minLen} ${maxLen} ${errAttr}></div>`;
            };
            return `
    <section class="form-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">${escapeHtml(c.eyebrow || 'Связь')}</span>
                <h2>${escapeHtml(c.title || 'Напишите нам')}</h2>
                ${c.subtitle ? `<p class="section-subtitle">${escapeHtml(c.subtitle)}</p>` : ''}
            </div>
            <form class="custom-form" novalidate${c.recipientEmail ? ` data-recipient="${escapeAttr(c.recipientEmail)}"` : ''}>
                ${fields.map(renderField).join('')}
                <button type="submit" class="btn-primary full-width">${escapeHtml(c.buttonText || 'Отправить')}</button>
            </form>
        </div>
    </section>`;
        }

        case 'partners': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { name: 'Acme Co' }, { name: 'TechCorp' }, { name: 'StartupX' },
                { name: 'BigBrand' }, { name: 'NewCo' }, { name: 'Future Ltd' }
            ];
            return `
    <section class="partners-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Партнёры</span>
                <h2>${escapeHtml(c.title || 'Нам доверяют')}</h2>
            </div>
            <div class="partners-grid">
                ${items.map(p => `
                <div class="partner-item" title="${escapeAttr(p.name || '')}">${p.logo ? `<img src="${escapeAttr(p.logo)}" alt="${escapeAttr(p.name || '')}" loading="lazy">` : escapeHtml(p.name || '')}</div>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'newsletter':
            return `
    <section class="newsletter-section section-padded" id="${id}">
        <div class="container">
            <div class="newsletter-card">
                <div class="newsletter-icon" aria-hidden="true">✉️</div>
                <h2>${escapeHtml(c.title || 'Будьте в курсе')}</h2>
                <p>${escapeHtml(c.subtitle || 'Подпишитесь на рассылку и получайте новости первыми')}</p>
                <form class="newsletter-form" novalidate${c.recipientEmail ? ` data-recipient="${escapeAttr(c.recipientEmail)}"` : ''}>
                    <input type="email" name="email" placeholder="${escapeAttr(c.placeholder || 'your@email.com')}" required>
                    <button type="submit" class="btn-primary">${escapeHtml(c.buttonText || 'Подписаться')}</button>
                </form>
                <small class="newsletter-note">Никакого спама, отписаться можно в один клик</small>
            </div>
        </div>
    </section>`;

        case 'social':
            return `
    <section class="social-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Соцсети</span>
                <h2>${escapeHtml(c.title || 'Мы в социальных сетях')}</h2>
            </div>
            <div class="social-grid">
                <a href="${escapeAttr(c.twitter || '#')}" class="social-link" target="_blank" rel="noopener" aria-label="Twitter / X"><span class="social-icon">𝕏</span><span>Twitter / X</span></a>
                <a href="${escapeAttr(c.instagram || '#')}" class="social-link" target="_blank" rel="noopener" aria-label="Instagram"><span class="social-icon">📷</span><span>Instagram</span></a>
                <a href="${escapeAttr(c.youtube || '#')}" class="social-link" target="_blank" rel="noopener" aria-label="YouTube"><span class="social-icon">▶</span><span>YouTube</span></a>
                <a href="${escapeAttr(c.telegram || '#')}" class="social-link" target="_blank" rel="noopener" aria-label="Telegram"><span class="social-icon">✈</span><span>Telegram</span></a>
                <a href="${escapeAttr(c.linkedin || '#')}" class="social-link" target="_blank" rel="noopener" aria-label="LinkedIn"><span class="social-icon">in</span><span>LinkedIn</span></a>
                <a href="${escapeAttr(c.github || '#')}" class="social-link" target="_blank" rel="noopener" aria-label="GitHub"><span class="social-icon">⌨</span><span>GitHub</span></a>
            </div>
        </div>
    </section>`;

        // ===== НОВЫЕ ТИПЫ СЕКЦИЙ =====

        case 'process': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { title: 'Заявка', description: 'Вы оставляете заявку через форму' },
                { title: 'Обсуждение', description: 'Связываемся с вами и обсуждаем детали' },
                { title: 'Работа', description: 'Выполняем задачу в оговорённый срок' },
                { title: 'Результат', description: 'Передаём готовый результат и собираем обратную связь' }
            ];
            const layout = section.layout || 'steps';

            if (layout === 'vertical') {
                return `
    <section class="process-section process-vertical section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Процесс</span>
                <h2>${escapeHtml(c.title || 'Как мы работаем')}</h2>
            </div>
            <div class="process-vertical-list">
                ${items.map((p, i) => `
                <article class="process-vertical-item reveal">
                    <div class="process-vertical-number">${String(i + 1).padStart(2, '0')}</div>
                    <div class="process-vertical-body">
                        <h3>${escapeHtml(p.title || '')}</h3>
                        <p>${escapeHtml(p.description || '')}</p>
                    </div>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
            }

            // steps (default) — горизонтально
            return `
    <section class="process-section process-steps section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Процесс</span>
                <h2>${escapeHtml(c.title || 'Как мы работаем')}</h2>
            </div>
            <div class="process-steps-grid">
                ${items.map((p, i) => `
                <article class="process-step reveal">
                    <div class="process-step-number">${i + 1}</div>
                    <h3>${escapeHtml(p.title || '')}</h3>
                    <p>${escapeHtml(p.description || '')}</p>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'comparison': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { feature: 'Время доставки', us: '1-2 дня', them: '5-7 дней' },
                { feature: 'Бесплатный возврат', us: 'Да, 30 дней', them: 'Только за свой счёт' },
                { feature: 'Гарантия качества', us: '2 года', them: '6 месяцев' },
                { feature: 'Поддержка 24/7', us: 'Да', them: 'Только в рабочее время' }
            ];
            const usLabel = c.usLabel || 'Мы';
            const themLabel = c.themLabel || 'Другие';
            return `
    <section class="comparison-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Сравнение</span>
                <h2>${escapeHtml(c.title || 'Почему мы')}</h2>
            </div>
            <div class="comparison-table-wrap">
                <table class="comparison-table">
                    <thead>
                        <tr>
                            <th></th>
                            <th class="us-col">${escapeHtml(usLabel)}</th>
                            <th>${escapeHtml(themLabel)}</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.map(it => `
                        <tr>
                            <td class="feature-name">${escapeHtml(it.feature || '')}</td>
                            <td class="us-col"><span class="check">✓</span> ${escapeHtml(it.us || '')}</td>
                            <td class="them-col">${escapeHtml(it.them || '')}</td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    </section>`;
        }

        case 'banner': {
            return `
    <section class="banner-section" id="${id}">
        <div class="container">
            <div class="banner-wrap">
                <div class="banner-text">
                    <h3>${escapeHtml(c.title || 'Специальное предложение')}</h3>
                    ${c.subtitle ? `<p>${escapeHtml(c.subtitle)}</p>` : ''}
                </div>
                ${c.buttonText ? `<button type="button" class="btn-accent banner-btn">${escapeHtml(c.buttonText)}</button>` : ''}
            </div>
        </div>
    </section>`;
        }

        case 'locations': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { name: 'Главный офис', address: 'г. Москва, ул. Тверская, 1', phone: '+7 (495) 123-45-67', hours: 'Пн-Пт: 9:00-19:00' },
                { name: 'Филиал', address: 'г. Санкт-Петербург, Невский пр., 50', phone: '+7 (812) 765-43-21', hours: 'Пн-Пт: 10:00-20:00' }
            ];
            return `
    <section class="locations-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Адреса</span>
                <h2>${escapeHtml(c.title || 'Где нас найти')}</h2>
            </div>
            <div class="locations-grid">
                ${items.map(loc => `
                <article class="location-card reveal">
                    ${loc.mapEmbedUrl ? `<div class="location-map"><iframe src="${escapeAttr(loc.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Карта: ${escapeAttr(loc.name || '')}"></iframe></div>` : ''}
                    <div class="location-icon" aria-hidden="true">📍</div>
                    <h3>${escapeHtml(loc.name || '')}</h3>
                    <p class="location-address">${escapeHtml(loc.address || '')}</p>
                    ${loc.phone ? `<p class="location-phone"><span aria-hidden="true">📞</span> <a href="tel:${escapeAttr(loc.phone)}">${escapeHtml(loc.phone)}</a></p>` : ''}
                    ${loc.hours ? `<p class="location-hours"><span aria-hidden="true">🕐</span> ${escapeHtml(loc.hours)}</p>` : ''}
                </article>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'awards': {
            const items = Array.isArray(c.items) && c.items.length > 0 ? c.items : [
                { year: '2025', title: 'Лучший сервис года', org: 'Industry Awards' },
                { year: '2024', title: 'Премия за инновации', org: 'Tech Summit' },
                { year: '2023', title: 'Выбор клиентов', org: 'Customer Voice' }
            ];
            return `
    <section class="awards-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Награды</span>
                <h2>${escapeHtml(c.title || 'Признание')}</h2>
            </div>
            <div class="awards-grid">
                ${items.map(a => `
                <article class="award-card reveal">
                    <div class="award-icon" aria-hidden="true">🏆</div>
                    <div class="award-year">${escapeHtml(a.year || '')}</div>
                    <h3>${escapeHtml(a.title || '')}</h3>
                    <p>${escapeHtml(a.org || '')}</p>
                </article>`).join('')}
            </div>
        </div>
    </section>`;
        }

        case 'countdown': {
            const targetDate = c.targetDate || '';
            return `
    <section class="countdown-section section-padded" id="${id}">
        <div class="container">
            <div class="section-header">
                <span class="eyebrow">Ограниченное предложение</span>
                <h2>${escapeHtml(c.title || 'Успейте до окончания акции')}</h2>
                ${c.subtitle ? `<p class="section-subtitle">${escapeHtml(c.subtitle)}</p>` : ''}
            </div>
            <div class="countdown-grid" data-countdown="${escapeAttr(targetDate)}">
                <div class="countdown-item"><span class="countdown-value" data-countdown-days>00</span><span class="countdown-label">дней</span></div>
                <div class="countdown-item"><span class="countdown-value" data-countdown-hours>00</span><span class="countdown-label">часов</span></div>
                <div class="countdown-item"><span class="countdown-value" data-countdown-minutes>00</span><span class="countdown-label">минут</span></div>
                <div class="countdown-item"><span class="countdown-value" data-countdown-seconds>00</span><span class="countdown-label">секунд</span></div>
            </div>
            ${c.buttonText ? `<div class="countdown-action"><button type="button" class="btn-accent">${escapeHtml(c.buttonText)}</button></div>` : ''}
        </div>
    </section>`;
        }

        default:
            return '';
    }
}

module.exports = { renderSection };
