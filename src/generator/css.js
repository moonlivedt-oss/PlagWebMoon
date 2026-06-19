const { safeColor } = require('../utils/escape');
const { generateDarkPalette } = require('../utils/color');
const STYLE_PRESETS = require('../data/stylePresets');
const FONT_PRESETS = require('../data/fontPresets');
const BACKGROUND_PRESETS = require('../data/backgroundPresets');
const CURSOR_PRESETS = require('../data/cursorPresets');
const HOVER_EFFECTS = require('../data/hoverEffects');
const CARD_EFFECTS = require('../data/cardEffects');
const SCROLL_ANIMATIONS = require('../data/scrollAnimations');

function generateCSS(data) {
    const raw = data.colors || {};
    const lightColors = {
        primary: safeColor(raw.primary, '#3498db'),
        secondary: safeColor(raw.secondary, '#2c3e50'),
        accent: safeColor(raw.accent, '#e74c3c'),
        background: safeColor(raw.background, '#ffffff'),
        text: safeColor(raw.text, '#1a1a1a')
    };
    const darkColors = data.darkColors || generateDarkPalette(lightColors);
    const stylePreset = STYLE_PRESETS[data.stylePreset] || STYLE_PRESETS.modern;
    const fontPreset = FONT_PRESETS[data.fontPreset] || FONT_PRESETS.sans;
    const animation = (data.animation && typeof data.animation === 'object')
        ? data.animation
        : { preset: 'on' };
    const animPreset = (typeof animation.preset === 'string' && animation.preset in {on:1,slow:1,subtle:1,off:1})
        ? animation.preset : 'on';
    const animDurations = { on: 700, slow: 1100, subtle: 450, off: 0 };
    const animDuration = animDurations[animPreset];
    const animDisabled = animPreset === 'off';

    // Эффекты
    const effects = (data.effects && typeof data.effects === 'object') ? data.effects : {};
    const scrollAnim = (effects.scrollAnimation && effects.scrollAnimation in SCROLL_ANIMATIONS) ? effects.scrollAnimation : 'fade-up';
    const hoverEffect = (effects.hover && effects.hover in HOVER_EFFECTS) ? effects.hover : 'lift';
    const cardEffect = (effects.cards && effects.cards in CARD_EFFECTS) ? effects.cards : 'flat';
    const cursorPreset = (effects.cursor && effects.cursor in CURSOR_PRESETS) ? effects.cursor : 'default';
    const cursorEmoji = effects.cursorEmoji || '✨';
    const parallaxEnabled = effects.parallax !== false; // по умолчанию ON

    // Глобальный фон (если задан) и фон под hero
    const siteBackground = (data.siteBackground && data.siteBackground in BACKGROUND_PRESETS) ? data.siteBackground : 'none';

    return `/* ============================================================
   Сгенерировано One Page Site Builder
   Стиль: ${stylePreset.label} | Шрифт: ${fontPreset.label}
   ============================================================ */

:root {
    /* Светлая палитра (по умолчанию) */
    --color-primary: ${lightColors.primary};
    --color-secondary: ${lightColors.secondary};
    --color-accent: ${lightColors.accent};
    --color-background: ${lightColors.background};
    --color-text: ${lightColors.text};

    /* Производные цвета */
    --color-surface: color-mix(in srgb, var(--color-background) 94%, var(--color-text) 6%);
    --color-card: color-mix(in srgb, var(--color-background) 97%, var(--color-text) 3%);
    --color-muted: color-mix(in srgb, var(--color-text) 60%, var(--color-background) 40%);
    --color-border: color-mix(in srgb, var(--color-text) 12%, var(--color-background) 88%);
    --color-glass: color-mix(in srgb, var(--color-background) 70%, transparent);

    /* Шрифты */
    --font-heading: '${fontPreset.heading}', system-ui, -apple-system, sans-serif;
    --font-body: '${fontPreset.body}', system-ui, -apple-system, sans-serif;
    --weight-heading: ${stylePreset.headingWeight};
    --weight-body: ${stylePreset.bodyWeight};

    /* Стилевые токены */
    --radius: ${stylePreset.radius};
    --radius-button: ${stylePreset.buttonRadius};
    --card-shadow: ${stylePreset.cardShadow};
    --card-shadow-hover: ${stylePreset.cardShadowHover};
    --card-border: ${stylePreset.cardBorder};
    --section-padding: ${stylePreset.sectionPadding};
    --hero-padding: ${stylePreset.heroPadding};
    --transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    --anim-duration: ${animDuration}ms;
}

[data-theme="dark"] {
    --color-primary: ${darkColors.primary};
    --color-secondary: ${darkColors.secondary};
    --color-accent: ${darkColors.accent};
    --color-background: ${darkColors.background};
    --color-text: ${darkColors.text};
    --color-surface: color-mix(in srgb, var(--color-background) 90%, var(--color-text) 10%);
    --color-card: color-mix(in srgb, var(--color-background) 93%, var(--color-text) 7%);
    --color-muted: color-mix(in srgb, var(--color-text) 65%, var(--color-background) 35%);
    --color-border: color-mix(in srgb, var(--color-text) 18%, var(--color-background) 82%);
    --color-glass: color-mix(in srgb, var(--color-background) 60%, transparent);
}

@supports not (color: color-mix(in srgb, red, blue)) {
    :root {
        --color-surface: #f8f9fa;
        --color-card: #ffffff;
        --color-muted: #6b7280;
        --color-border: #e5e7eb;
        --color-glass: rgba(255, 255, 255, 0.7);
    }
    [data-theme="dark"] {
        --color-surface: #1a1a2e;
        --color-card: #16213e;
        --color-muted: #9ca3af;
        --color-border: #374151;
        --color-glass: rgba(15, 15, 26, 0.7);
    }
}

* { margin: 0; padding: 0; box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
    font-family: var(--font-body);
    font-weight: var(--weight-body);
    line-height: 1.6;
    color: var(--color-text);
    background-color: var(--color-background);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    transition: background-color var(--transition), color var(--transition);
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-heading);
    font-weight: var(--weight-heading);
    line-height: 1.2;
    letter-spacing: -0.02em;
}

img { max-width: 100%; height: auto; display: block; }

.container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

.section-padded { padding: var(--section-padding); }

.sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}

.skip-link {
    position: absolute; top: -100px; left: 0; background: var(--color-primary);
    color: #fff; padding: 12px 20px; z-index: 2000; text-decoration: none;
    border-radius: 0 0 var(--radius) 0;
}
.skip-link:focus { top: 0; }

/* ============ NAVBAR ============ */
.navbar {
    background-color: ${stylePreset.glass ? 'var(--color-glass)' : 'var(--color-background)'};
    ${stylePreset.glass ? 'backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);' : ''}
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 1000;
    border-bottom: 1px solid var(--color-border);
    transition: background-color var(--transition);
}

.navbar .container { display: flex; justify-content: space-between; align-items: center; gap: 2rem; }
.logo { font-family: var(--font-heading); font-size: 1.4rem; font-weight: 700; color: var(--color-text); text-decoration: none; letter-spacing: -0.02em; }
.nav-menu { display: flex; list-style: none; gap: 2rem; flex-wrap: wrap; }
.nav-menu a { color: var(--color-text); text-decoration: none; font-size: 0.95rem; font-weight: 500; transition: color var(--transition); position: relative; }
.nav-menu a:hover, .nav-menu a:focus { color: var(--color-primary); }
.nav-menu a::after { content: ''; position: absolute; bottom: -4px; left: 0; right: 0; height: 2px; background: var(--color-primary); transform: scaleX(0); transition: transform var(--transition); }
.nav-menu a:hover::after { transform: scaleX(1); }

.nav-toggle { display: none; background: none; border: 0; cursor: pointer; padding: 8px; }
.nav-toggle span { display: block; width: 22px; height: 2px; background: var(--color-text); margin: 5px 0; transition: transform var(--transition), opacity var(--transition); border-radius: 2px; }
.nav-toggle[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nav-toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.nav-toggle[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* Переключатель темы */
.theme-toggle {
    position: relative; width: 56px; height: 28px;
    background: var(--color-surface); border: 1px solid var(--color-border);
    border-radius: 999px; cursor: pointer; padding: 0; flex-shrink: 0;
    transition: background var(--transition);
}
.theme-toggle-icon {
    position: absolute; top: 50%; transform: translateY(-50%);
    width: 22px; height: 22px; display: flex; align-items: center; justify-content: center;
    font-size: 13px; line-height: 1; border-radius: 50%;
    transition: transform var(--transition), opacity var(--transition);
}
.theme-toggle-sun { left: 3px; background: var(--color-accent); color: #fff; opacity: 1; }
.theme-toggle-moon { right: 3px; background: transparent; color: var(--color-muted); opacity: 1; }
[data-theme="dark"] .theme-toggle-sun { background: transparent; color: var(--color-muted); }
[data-theme="dark"] .theme-toggle-moon { background: var(--color-primary); color: #fff; }

/* ============ HERO ============ */
.hero-section {
    position: relative; overflow: hidden;
    padding: var(--hero-padding);
    text-align: center;
    background: ${stylePreset.gradient ? 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' : 'var(--color-surface)'};
    color: ${stylePreset.gradient ? '#fff' : 'var(--color-text)'};
}

.hero-bg-effects { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.blob {
    position: absolute; border-radius: 50%; filter: blur(60px); opacity: 0.5;
    animation: blobFloat 20s ease-in-out infinite;
}
.blob-1 { width: 500px; height: 500px; top: -100px; left: -150px; background: var(--color-accent); }
.blob-2 { width: 600px; height: 600px; bottom: -200px; right: -200px; background: var(--color-primary); animation-delay: -10s; }

@keyframes blobFloat {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(50px, -30px) scale(1.1); }
    66% { transform: translate(-30px, 40px) scale(0.95); }
}

.hero-content { position: relative; z-index: 1; max-width: 800px; margin: 0 auto; }

.hero-badge {
    display: inline-block;
    padding: 6px 16px;
    background: ${stylePreset.gradient ? 'rgba(255,255,255,0.15)' : 'var(--color-card)'};
    ${stylePreset.gradient ? 'backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.25);' : 'border: 1px solid var(--color-border);'}
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
}

.hero-title {
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    margin-bottom: 1.5rem;
    line-height: 1.1;
    ${stylePreset.gradient ? 'text-shadow: 0 2px 30px rgba(0,0,0,0.2);' : ''}
}

.hero-subtitle {
    font-size: clamp(1.05rem, 2vw, 1.35rem);
    margin-bottom: 2.5rem;
    opacity: 0.9;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
}

.hero-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

/* ============ КНОПКИ ============ */
.btn-primary, .btn-outline, .btn-accent, .btn-light {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    padding: 0.95rem 2rem; font-size: 1rem; font-weight: 600; font-family: inherit;
    border: 0; border-radius: var(--radius-button); cursor: pointer;
    transition: transform var(--transition), box-shadow var(--transition), background var(--transition);
    text-decoration: none; line-height: 1;
}

.btn-primary { background: var(--color-primary); color: #fff; ${stylePreset.label === 'Bold / Brutalism' ? 'border: 3px solid var(--color-text);' : ''} }
.btn-primary:hover, .btn-primary:focus { transform: translateY(-2px); box-shadow: 0 8px 20px color-mix(in srgb, var(--color-primary) 40%, transparent); }

.btn-outline {
    background: transparent;
    color: ${stylePreset.gradient ? '#fff' : 'var(--color-text)'};
    border: 2px solid ${stylePreset.gradient ? 'rgba(255,255,255,0.5)' : 'var(--color-text)'};
}
.btn-outline:hover, .btn-outline:focus { background: ${stylePreset.gradient ? 'rgba(255,255,255,0.15)' : 'var(--color-text)'}; color: ${stylePreset.gradient ? '#fff' : 'var(--color-background)'}; }

.btn-accent { background: var(--color-accent); color: #fff; }
.btn-accent:hover { transform: translateY(-2px); box-shadow: 0 8px 20px color-mix(in srgb, var(--color-accent) 40%, transparent); }

.btn-light { background: #fff; color: var(--color-text); }
.btn-light:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.15); }

.full-width { width: 100%; }

/* ============ SECTION HEADERS ============ */
.section-header { text-align: center; margin-bottom: 4rem; }
.eyebrow {
    display: inline-block;
    color: var(--color-primary);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    margin-bottom: 1rem;
}
.section-header h2 { font-size: clamp(1.9rem, 4vw, 3rem); margin-bottom: 0.75rem; }
.section-subtitle { color: var(--color-muted); font-size: 1.1rem; max-width: 600px; margin: 0 auto; }

/* ============ ABOUT ============ */
.about-section { background: var(--color-surface); }
.about-text { font-size: clamp(1.1rem, 2vw, 1.4rem); text-align: center; max-width: 800px; margin: 0 auto; line-height: 1.7; color: var(--color-text); }

/* ============ SERVICES / FEATURES ============ */
.services-grid, .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
}

.service-card, .feature-item {
    background: var(--color-card);
    border: var(--card-border);
    padding: 2.5rem 2rem;
    border-radius: var(--radius);
    box-shadow: var(--card-shadow);
    transition: transform var(--transition), box-shadow var(--transition);
    text-align: center;
}

.service-card:hover, .feature-item:hover {
    transform: translateY(-6px);
    box-shadow: var(--card-shadow-hover);
}

.service-icon, .feature-icon {
    font-size: 2.5rem;
    margin-bottom: 1.25rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 64px;
    height: 64px;
    border-radius: var(--radius);
    background: color-mix(in srgb, var(--color-primary) 12%, transparent);
}

.service-card h3, .feature-item h3 { font-size: 1.35rem; margin-bottom: 0.75rem; color: var(--color-text); }
.service-card p, .feature-item p { color: var(--color-muted); line-height: 1.6; }

/* ============ GALLERY ============ */
.gallery-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.25rem; }
.gallery-item { position: relative; overflow: hidden; border-radius: var(--radius); aspect-ratio: 1; margin: 0; box-shadow: var(--card-shadow); }
.gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.gallery-item:hover img { transform: scale(1.08); }
.gallery-placeholder {
    width: 100%; height: 100%;
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 1.1rem; font-weight: 600;
    transition: transform 0.5s ease;
}
.gallery-item:hover .gallery-placeholder { transform: scale(1.08); }

/* ============ TESTIMONIALS ============ */
.testimonials-section { background: var(--color-surface); }
.testimonials-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
.testimonial-card {
    background: var(--color-card);
    border: var(--card-border);
    padding: 2.5rem 2rem;
    border-radius: var(--radius);
    box-shadow: var(--card-shadow);
    position: relative;
}
.testimonial-quote {
    position: absolute; top: -10px; left: 24px;
    font-family: var(--font-heading); font-size: 5rem; font-weight: 700;
    color: var(--color-primary); line-height: 1; opacity: 0.3;
}
.testimonial-text { font-size: 1.05rem; line-height: 1.7; margin-bottom: 1.5rem; color: var(--color-text); position: relative; z-index: 1; }
.testimonial-author strong { display: block; color: var(--color-text); margin-bottom: 0.2rem; }
.testimonial-author span { color: var(--color-muted); font-size: 0.9rem; }

/* ============ TEAM ============ */
.team-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 2rem; }
.team-member {
    background: var(--color-card);
    border: var(--card-border);
    padding: 2.5rem 1.5rem;
    border-radius: var(--radius);
    box-shadow: var(--card-shadow);
    text-align: center;
    transition: transform var(--transition);
}
.team-member:hover { transform: translateY(-6px); box-shadow: var(--card-shadow-hover); }
.member-photo {
    width: 100px; height: 100px; margin: 0 auto 1.25rem;
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    border-radius: 50%; display: flex; align-items: center; justify-content: center;
    font-size: 2.5rem; font-weight: 700; color: #fff;
}
.team-member h3 { font-size: 1.2rem; margin-bottom: 0.25rem; }
.member-role { color: var(--color-primary); font-weight: 600; font-size: 0.95rem; margin-bottom: 0.75rem; }
.member-bio { color: var(--color-muted); font-size: 0.9rem; line-height: 1.6; }

/* ============ PRICING ============ */
.pricing-section { background: var(--color-surface); }
.pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; max-width: 1100px; margin: 0 auto; align-items: stretch; }
.pricing-card {
    background: var(--color-card);
    border: var(--card-border);
    padding: 2.5rem 2rem;
    border-radius: var(--radius);
    box-shadow: var(--card-shadow);
    text-align: center;
    position: relative;
    display: flex;
    flex-direction: column;
    transition: transform var(--transition), box-shadow var(--transition);
}
.pricing-card:hover { transform: translateY(-6px); box-shadow: var(--card-shadow-hover); }
.pricing-card.featured {
    border: 2px solid var(--color-primary);
    background: ${stylePreset.glass ? 'linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 8%, var(--color-card)), var(--color-card))' : 'var(--color-card)'};
}
.pricing-card .badge {
    position: absolute; top: -14px; left: 50%; transform: translateX(-50%);
    background: var(--color-primary); color: #fff;
    padding: 0.5rem 1.25rem; border-radius: 999px;
    font-size: 0.8rem; font-weight: 700;
    letter-spacing: 0.05em; text-transform: uppercase;
}
.pricing-card h3 { font-size: 1.4rem; margin-bottom: 1rem; }
.price { font-size: 3rem; font-weight: 700; color: var(--color-primary); margin-bottom: 2rem; font-family: var(--font-heading); }
.price span { font-size: 0.95rem; color: var(--color-muted); font-weight: 500; }
.features { list-style: none; margin-bottom: 2rem; text-align: left; flex-grow: 1; }
.features li { padding: 0.75rem 0; border-bottom: 1px solid var(--color-border); color: var(--color-text); }
.features li:last-child { border-bottom: 0; }
.features li::before { content: '✓'; display: inline-block; width: 24px; height: 24px; line-height: 24px; text-align: center; background: color-mix(in srgb, var(--color-primary) 15%, transparent); color: var(--color-primary); border-radius: 50%; margin-right: 12px; font-weight: 700; font-size: 0.8rem; }

/* ============ FAQ ============ */
.faq-list { max-width: 800px; margin: 0 auto; }
.faq-item {
    background: var(--color-card);
    border: var(--card-border);
    margin-bottom: 1rem;
    border-radius: var(--radius);
    overflow: hidden;
    transition: box-shadow var(--transition);
}
.faq-item[open] { box-shadow: var(--card-shadow-hover); }
.faq-question {
    padding: 1.5rem; font-weight: 600; font-size: 1.05rem; color: var(--color-text);
    cursor: pointer; transition: background var(--transition);
    list-style: none; position: relative; padding-right: 3.5rem;
}
.faq-question::-webkit-details-marker { display: none; }
.faq-question::after {
    content: ''; position: absolute; right: 1.5rem; top: 50%;
    width: 20px; height: 20px; background:
        linear-gradient(var(--color-primary), var(--color-primary)) center / 100% 2px no-repeat,
        linear-gradient(var(--color-primary), var(--color-primary)) center / 2px 100% no-repeat;
    transform: translateY(-50%) rotate(0deg); transition: transform var(--transition);
}
.faq-item[open] .faq-question::after { transform: translateY(-50%) rotate(45deg); }
.faq-question:hover { background: var(--color-surface); }
.faq-answer { padding: 0 1.5rem 1.5rem; color: var(--color-muted); line-height: 1.7; }

/* ============ STATS ============ */
.stats-section {
    background: ${stylePreset.gradient ? 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' : 'var(--color-surface)'};
    color: ${stylePreset.gradient ? '#fff' : 'var(--color-text)'};
}
.stats-section .section-header h2 { color: ${stylePreset.gradient ? '#fff' : 'var(--color-text)'}; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 3rem; }
.stat-item { text-align: center; }
.stat-number { font-family: var(--font-heading); font-size: clamp(2.5rem, 5vw, 4rem); font-weight: 700; margin-bottom: 0.5rem; line-height: 1; }
.stat-label { font-size: 1.05rem; opacity: 0.9; }

/* ============ CTA ============ */
.cta-section {
    padding: 6rem 0;
    background: linear-gradient(135deg, var(--color-secondary), var(--color-primary));
    color: #fff;
    text-align: center;
    position: relative;
    overflow: hidden;
}
.cta-section::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(circle at 30% 50%, var(--color-accent), transparent 50%);
    opacity: 0.3;
}
.cta-section .container { position: relative; z-index: 1; }
.cta-section h2 { color: #fff; font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; }
.cta-text { font-size: 1.2rem; margin-bottom: 2.5rem; opacity: 0.95; }
.cta-buttons { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

/* ============ CONTACT ============ */
.contact-section { background: var(--color-surface); }
.contact-form, .newsletter-form { max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; gap: 1rem; }
.contact-form input, .contact-form textarea {
    padding: 0.95rem 1.1rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-button);
    font-size: 1rem;
    font-family: inherit;
    background: var(--color-card);
    color: var(--color-text);
    transition: border-color var(--transition), box-shadow var(--transition);
}
.contact-form input:focus, .contact-form textarea:focus {
    outline: 0; border-color: var(--color-primary);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-primary) 15%, transparent);
}

/* ============ VIDEO ============ */
.video-wrapper {
    max-width: 960px; margin: 0 auto; aspect-ratio: 16/9;
    border-radius: var(--radius); overflow: hidden;
    box-shadow: var(--card-shadow-hover);
}
.video-wrapper iframe { width: 100%; height: 100%; border: 0; }
.video-placeholder {
    width: 100%; height: 100%;
    background: linear-gradient(135deg, var(--color-secondary), var(--color-primary));
    color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.75rem;
}
.video-placeholder .play-icon {
    width: 80px; height: 80px; border-radius: 50%;
    background: rgba(255,255,255,0.2); backdrop-filter: blur(10px);
    display: flex; align-items: center; justify-content: center;
    font-size: 2rem; padding-left: 5px;
}
.video-placeholder p { font-size: 1.2rem; font-weight: 600; }
.video-placeholder small { opacity: 0.8; }

/* ============ BLOG ============ */
.blog-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
.blog-card {
    background: var(--color-card); border: var(--card-border);
    border-radius: var(--radius); overflow: hidden;
    box-shadow: var(--card-shadow);
    transition: transform var(--transition), box-shadow var(--transition);
    display: flex; flex-direction: column;
}
.blog-card:hover { transform: translateY(-6px); box-shadow: var(--card-shadow-hover); }
.blog-cover {
    position: relative; aspect-ratio: 16/9; overflow: hidden;
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
}
.blog-cover-gradient { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.4)); }
.blog-category {
    position: absolute; top: 14px; left: 14px;
    background: rgba(255,255,255,0.95); color: var(--color-secondary);
    padding: 4px 12px; border-radius: 999px;
    font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;
    z-index: 1;
}
.blog-body { padding: 1.75rem; display: flex; flex-direction: column; gap: 0.75rem; flex-grow: 1; }
.blog-date { color: var(--color-muted); font-size: 0.85rem; }
.blog-card h3 { font-size: 1.3rem; line-height: 1.3; }
.blog-card p { color: var(--color-muted); flex-grow: 1; }
.blog-link { color: var(--color-primary); text-decoration: none; font-weight: 600; align-self: flex-start; transition: gap var(--transition); display: inline-flex; gap: 4px; }
.blog-link:hover { gap: 10px; }

/* ============ TIMELINE ============ */
.timeline { max-width: 900px; margin: 0 auto; position: relative; padding: 1rem 0; }
.timeline::before {
    content: ''; position: absolute; top: 0; bottom: 0; left: 50%;
    width: 2px; background: var(--color-border); transform: translateX(-50%);
}
.timeline-item { position: relative; width: 50%; padding: 1.25rem 2.5rem; box-sizing: border-box; }
.timeline-item[data-side="left"] { left: 0; text-align: right; }
.timeline-item[data-side="right"] { left: 50%; text-align: left; }
.timeline-dot {
    position: absolute; top: 28px;
    width: 18px; height: 18px; border-radius: 50%;
    background: var(--color-primary); border: 4px solid var(--color-background);
    box-shadow: 0 0 0 2px var(--color-primary);
    z-index: 1;
}
.timeline-item[data-side="left"] .timeline-dot { right: -9px; }
.timeline-item[data-side="right"] .timeline-dot { left: -9px; }
.timeline-content {
    background: var(--color-card); border: var(--card-border);
    padding: 1.5rem; border-radius: var(--radius); box-shadow: var(--card-shadow);
}
.timeline-date { color: var(--color-primary); font-weight: 700; font-size: 0.9rem; letter-spacing: 0.05em; margin-bottom: 0.5rem; }
.timeline-content h3 { font-size: 1.2rem; margin-bottom: 0.5rem; }
.timeline-content p { color: var(--color-muted); }

/* ============ FORM (custom) ============ */
.custom-form { max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.25rem; }
.form-field { display: flex; flex-direction: column; gap: 0.5rem; }
.form-field label { font-weight: 600; font-size: 0.95rem; color: var(--color-text); }
.form-field .req { color: var(--color-accent); }
.form-field input, .form-field textarea, .form-field select {
    padding: 0.85rem 1rem; border: 1px solid var(--color-border);
    border-radius: var(--radius-button); font-size: 1rem; font-family: inherit;
    background: var(--color-card); color: var(--color-text);
    transition: border-color var(--transition), box-shadow var(--transition);
}
.form-field input:focus, .form-field textarea:focus, .form-field select:focus {
    outline: 0; border-color: var(--color-primary);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-primary) 15%, transparent);
}

/* ============ PARTNERS ============ */
.partners-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;
    align-items: center; justify-items: center;
}
.partner-item {
    width: 100%; height: 80px; display: flex; align-items: center; justify-content: center;
    padding: 1rem; background: var(--color-card); border: var(--card-border);
    border-radius: var(--radius); color: var(--color-muted); font-weight: 600;
    font-family: var(--font-heading); font-size: 1.1rem; letter-spacing: 0.05em;
    transition: transform var(--transition), color var(--transition);
    opacity: 0.7; filter: grayscale(100%);
}
.partner-item:hover { transform: translateY(-3px); color: var(--color-text); opacity: 1; filter: grayscale(0); }
.partner-item img { max-height: 100%; max-width: 100%; object-fit: contain; }

/* ============ NEWSLETTER ============ */
.newsletter-card {
    max-width: 700px; margin: 0 auto; text-align: center;
    padding: 4rem 2rem;
    background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
    color: #fff; border-radius: var(--radius); position: relative; overflow: hidden;
}
.newsletter-card::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(circle at 80% 20%, var(--color-accent), transparent 60%);
    opacity: 0.4;
}
.newsletter-card > * { position: relative; z-index: 1; }
.newsletter-icon { font-size: 3rem; margin-bottom: 1rem; }
.newsletter-card h2 { color: #fff; font-size: 2rem; margin-bottom: 0.5rem; }
.newsletter-card p { margin-bottom: 2rem; opacity: 0.95; }
.newsletter-form { flex-direction: row; gap: 0.5rem; }
.newsletter-form input {
    flex-grow: 1; min-width: 0; padding: 0.95rem 1.1rem;
    border: 0; border-radius: var(--radius-button);
    background: rgba(255,255,255,0.95); color: var(--color-text);
    font-family: inherit; font-size: 1rem;
}
.newsletter-form input:focus { outline: 0; box-shadow: 0 0 0 4px rgba(255,255,255,0.3); }
.newsletter-note { display: block; margin-top: 1rem; opacity: 0.75; font-size: 0.85rem; }

/* ============ SOCIAL ============ */
.social-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; max-width: 900px; margin: 0 auto; }
.social-link {
    display: flex; align-items: center; gap: 12px;
    padding: 1.25rem 1.5rem; background: var(--color-card);
    border: var(--card-border); border-radius: var(--radius);
    color: var(--color-text); text-decoration: none; font-weight: 600;
    transition: transform var(--transition), box-shadow var(--transition);
    box-shadow: var(--card-shadow);
}
.social-link:hover { transform: translateY(-3px); box-shadow: var(--card-shadow-hover); color: var(--color-primary); }
.social-icon {
    display: inline-flex; align-items: center; justify-content: center;
    width: 36px; height: 36px; border-radius: 50%;
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    color: #fff; font-weight: 700; font-size: 1.1rem; flex-shrink: 0;
}

/* ============ АНИМАЦИИ ПОЯВЛЕНИЯ ============ */
.reveal { opacity: 0; transform: translateY(30px); transition: opacity var(--anim-duration) ease, transform var(--anim-duration) ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }

@keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

.hero-badge, .hero-title, .hero-subtitle, .hero-actions {
    animation: fadeInUp var(--anim-duration) ease backwards;
}
.hero-badge { animation-delay: 0s; }
.hero-title { animation-delay: 0.1s; }
.hero-subtitle { animation-delay: 0.2s; }
.hero-actions { animation-delay: 0.3s; }
${animDisabled ? `
/* === Анимации отключены пользователем === */
*, *::before, *::after {
    animation: none !important;
    transition: none !important;
}
.reveal { opacity: 1 !important; transform: none !important; }
.blob { display: none !important; }
` : ''}

.footer { background: var(--color-secondary); color: #fff; padding: 2.5rem 0; }
.footer p, .footer a { opacity: 0.92; font-size: 0.92rem; color: #fff; }
.footer a { text-decoration: none; transition: opacity var(--transition); }
.footer a:hover { opacity: 1; text-decoration: underline; }
.footer-copyright { margin: 0; opacity: 0.7; }

.footer-simple { text-align: center; }

.footer-columns .footer-main, .footer-rich .footer-main {
    padding-bottom: 2rem;
}
.footer-main {
    display: grid; gap: 2.5rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.15);
    margin-bottom: 1.5rem;
}

.footer-rich .footer-main {
    grid-template-columns: 1.4fr 3fr;
    align-items: start;
}
.footer-columns .footer-main {
    grid-template-columns: 1fr;
}

.footer-brand { max-width: 360px; }
.footer-logo { display: inline-block; font-size: 1.25rem; font-weight: 700; margin-bottom: 0.75rem; color: #fff !important; opacity: 1 !important; }
.footer-about { line-height: 1.6; margin-bottom: 1.25rem; opacity: 0.85; }

.footer-columns-grid, .footer-columns {
    display: grid; gap: 2rem;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
}
.footer-column h4 {
    font-size: 0.95rem; font-weight: 600; margin-bottom: 1rem;
    text-transform: uppercase; letter-spacing: 0.05em;
    opacity: 0.95;
}
.footer-column ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
.footer-column ul a { font-size: 0.9rem; opacity: 0.75; }
.footer-column ul a:hover { opacity: 1; }

.footer-socials { display: flex; gap: 10px; }
.footer-social {
    width: 36px; height: 36px; border-radius: 50%;
    display: inline-flex; align-items: center; justify-content: center;
    background: rgba(255, 255, 255, 0.1);
    color: #fff !important; opacity: 1 !important;
    font-size: 0.95rem; font-weight: 600;
    transition: background var(--transition), transform var(--transition);
}
.footer-social:hover { background: var(--color-primary); transform: translateY(-2px); text-decoration: none !important; }

.footer-bottom {
    display: flex; justify-content: space-between; align-items: center;
    flex-wrap: wrap; gap: 1rem;
}
.footer-columns .footer-bottom .footer-copyright { margin-right: auto; }

@media (max-width: 768px) {
    .footer-rich .footer-main { grid-template-columns: 1fr; }
    .footer-bottom { flex-direction: column; text-align: center; }
}

/* ============ FORM (расширенная) ============ */
.form-field-group { border: 0; padding: 0; margin-bottom: 1rem; }
.form-field-group legend { display: block; margin-bottom: 0.5rem; font-weight: 500; padding: 0; font-size: 0.95rem; }
.form-option { display: flex; align-items: center; gap: 0.5rem; padding: 0.4rem 0; cursor: pointer; font-size: 0.95rem; }
.form-option input { width: auto; margin: 0; cursor: pointer; }
.form-field-checkbox-single { margin-bottom: 1rem; }
.form-field-checkbox-single .form-option { padding: 0; }

.range-output {
    display: inline-block; padding: 2px 8px; margin-left: 8px;
    background: var(--color-primary); color: #fff;
    border-radius: 999px; font-size: 0.85rem; font-weight: 600;
}
input[type="range"] {
    width: 100%; -webkit-appearance: none; appearance: none;
    background: transparent; padding: 0; border: 0;
}
input[type="range"]::-webkit-slider-runnable-track {
    height: 6px; background: var(--color-border); border-radius: 3px;
}
input[type="range"]::-moz-range-track {
    height: 6px; background: var(--color-border); border-radius: 3px; border: 0;
}
input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none; appearance: none;
    width: 20px; height: 20px; border-radius: 50%;
    background: var(--color-primary); border: 2px solid var(--color-background);
    margin-top: -7px; cursor: pointer;
    box-shadow: 0 2px 6px rgba(0,0,0,0.15);
}
input[type="range"]::-moz-range-thumb {
    width: 20px; height: 20px; border-radius: 50%;
    background: var(--color-primary); border: 2px solid var(--color-background);
    cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.15);
}

/* Rating (звёзды) — реверсивный порядок для :checked трюка */
.rating-stars {
    display: inline-flex; flex-direction: row-reverse; justify-content: flex-end;
    gap: 4px; margin-top: 0.25rem;
}
.rating-stars input { display: none; }
.rating-stars label {
    font-size: 1.8rem; color: var(--color-border); cursor: pointer;
    transition: color var(--transition), transform 0.15s;
    line-height: 1;
}
.rating-stars label:hover,
.rating-stars label:hover ~ label,
.rating-stars input:checked ~ label {
    color: #f59e0b;
}
.rating-stars label:hover { transform: scale(1.15); }

input[type="file"] {
    padding: 8px 12px;
}
input[type="date"], input[type="time"] {
    font-family: inherit;
}

/* Сообщения валидации */
.custom-form input:invalid:not(:placeholder-shown),
.custom-form textarea:invalid:not(:placeholder-shown),
.custom-form select:invalid {
    border-color: #ef4444;
}
.field-error-msg {
    display: block; font-size: 0.85rem; color: #ef4444;
    margin-top: 4px; min-height: 1.2em;
}

.req { color: var(--color-accent); margin-left: 2px; }

/* ============ HERO LAYOUTS ============ */
.hero-split { display: grid; grid-template-columns: 1.1fr 1fr; gap: 4rem; align-items: center; position: relative; z-index: 1; min-height: 60vh; }
.hero-split .hero-content { text-align: left; margin: 0; max-width: none; }
.hero-split .hero-subtitle { margin-left: 0; margin-right: 0; }
.hero-split .hero-actions { justify-content: flex-start; }
.hero-section.hero-split-right .hero-split { direction: rtl; }
.hero-section.hero-split-right .hero-split > * { direction: ltr; }
.hero-visual { position: relative; height: 400px; }
.hero-visual-shape {
    position: absolute; border-radius: 30% 70% 50% 50% / 50% 40% 60% 50%;
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    animation: blobFloat 18s ease-in-out infinite;
}
.hero-shape-1 { width: 70%; height: 70%; top: 5%; left: 10%; opacity: 0.85; }
.hero-shape-2 { width: 45%; height: 45%; bottom: 5%; right: 5%; background: linear-gradient(135deg, var(--color-accent), var(--color-secondary)); animation-delay: -8s; opacity: 0.7; }
.hero-shape-3 { width: 30%; height: 30%; top: 40%; left: 50%; background: var(--color-secondary); animation-delay: -15s; opacity: 0.5; }

.hero-section.hero-minimal { background: var(--color-background); color: var(--color-text); padding: calc(var(--hero-padding) * 0.85); }
.hero-section.hero-minimal .hero-title { font-size: clamp(2rem, 5vw, 3.5rem); }

.hero-section.hero-video-bg { color: #fff; background: #000; min-height: 70vh; display: flex; align-items: center; }
.hero-video-wrap { position: absolute; inset: 0; overflow: hidden; }
.hero-video-wrap iframe {
    position: absolute; top: 50%; left: 50%; width: 100%; height: 100%; min-width: 177.77vh; min-height: 56.25vw;
    transform: translate(-50%, -50%); pointer-events: none;
}
.hero-video-overlay { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.55); }
.hero-section.hero-video-bg .hero-content { position: relative; z-index: 1; }
.hero-section.hero-video-bg .hero-badge { background: rgba(255,255,255,0.15); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.25); }
.hero-section.hero-video-bg .btn-outline { color: #fff; border-color: rgba(255,255,255,0.6); }

/* ============ ABOUT LAYOUTS ============ */
.about-grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 4rem; align-items: start; }
.about-two-column .about-header-col h2 { font-size: clamp(2rem, 4vw, 2.8rem); }
.about-two-column .about-text-col p { margin-bottom: 1.25rem; font-size: 1.1rem; line-height: 1.7; color: var(--color-muted); }

.about-image-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
.about-image-side { height: 420px; position: relative; }
.about-image-placeholder {
    width: 100%; height: 100%; border-radius: var(--radius); overflow: hidden; position: relative;
    background: linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 25%, transparent), color-mix(in srgb, var(--color-accent) 25%, transparent));
}
.about-image-shape {
    position: absolute; inset: 15%;
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    border-radius: 50% 30% 50% 30% / 40% 50% 40% 50%;
    opacity: 0.8;
    animation: blobFloat 22s ease-in-out infinite;
}
.section-header-left { text-align: left; margin-bottom: 1.5rem; }
.about-with-image .about-content-side .about-text { text-align: left; max-width: none; margin: 0; }

/* ============ SERVICES LAYOUTS ============ */
.services-icon-list { max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.25rem; }
.service-list-item {
    display: flex; gap: 1.5rem; align-items: flex-start;
    padding: 1.5rem; background: var(--color-card); border-radius: var(--radius);
    border: var(--card-border); box-shadow: var(--card-shadow);
    transition: transform var(--transition), box-shadow var(--transition);
}
.service-list-item:hover { transform: translateX(6px); box-shadow: var(--card-shadow-hover); }
.service-list-icon {
    font-size: 2rem; flex-shrink: 0; width: 56px; height: 56px;
    display: flex; align-items: center; justify-content: center;
    background: color-mix(in srgb, var(--color-primary) 12%, transparent);
    border-radius: var(--radius);
}
.service-list-body h3 { margin-bottom: 0.5rem; font-size: 1.2rem; }
.service-list-body p { color: var(--color-muted); margin: 0; }

.services-numbered-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; counter-reset: services; }
.service-numbered-card {
    padding: 2.5rem 2rem 2rem; background: var(--color-card); border-radius: var(--radius);
    border: var(--card-border); box-shadow: var(--card-shadow); position: relative;
    transition: transform var(--transition), box-shadow var(--transition);
}
.service-numbered-card:hover { transform: translateY(-6px); box-shadow: var(--card-shadow-hover); }
.service-number {
    position: absolute; top: -20px; left: 24px;
    font-size: 3rem; font-weight: 900; color: var(--color-primary);
    background: var(--color-background); padding: 0 12px; line-height: 1;
    font-family: var(--font-heading);
}
.service-numbered-card h3 { margin-bottom: 0.75rem; margin-top: 0.5rem; }
.service-numbered-card p { color: var(--color-muted); margin: 0; }

.services-compact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; }
.service-compact-tile {
    padding: 1.5rem 1rem; background: var(--color-card); border-radius: var(--radius);
    border: var(--card-border); text-align: center;
    transition: transform var(--transition), background var(--transition);
}
.service-compact-tile:hover { transform: translateY(-3px); background: color-mix(in srgb, var(--color-primary) 6%, var(--color-card)); }
.service-compact-icon { font-size: 1.8rem; display: block; margin-bottom: 0.5rem; }
.service-compact-tile h3 { font-size: 1rem; margin: 0; }

/* ============ FEATURES LAYOUTS ============ */
.features-alternating-list { display: flex; flex-direction: column; gap: 4rem; max-width: 1100px; margin: 0 auto; }
.feature-alt-row {
    display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center;
}
.feature-alt-row[data-side="right"] { direction: rtl; }
.feature-alt-row[data-side="right"] > * { direction: ltr; }
.feature-alt-visual {
    height: 280px; border-radius: var(--radius); overflow: hidden;
    background: linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 18%, var(--color-background)), color-mix(in srgb, var(--color-accent) 18%, var(--color-background)));
    display: flex; align-items: center; justify-content: center;
}
.feature-alt-icon { font-size: 5rem; }
.feature-alt-body h3 { font-size: clamp(1.5rem, 3vw, 2rem); margin-bottom: 1rem; }
.feature-alt-body p { font-size: 1.1rem; color: var(--color-muted); line-height: 1.7; }

.features-inline-list { list-style: none; padding: 0; max-width: 900px; margin: 0 auto; display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
.feature-inline-item {
    display: flex; gap: 1rem; align-items: flex-start;
    padding: 1.25rem; border-radius: var(--radius);
    background: var(--color-card); border: var(--card-border);
}
.feature-inline-icon {
    font-size: 1.5rem; flex-shrink: 0; width: 44px; height: 44px;
    display: flex; align-items: center; justify-content: center;
    background: color-mix(in srgb, var(--color-primary) 14%, transparent);
    border-radius: 50%;
}
.feature-inline-item > div { display: flex; flex-direction: column; gap: 0.25rem; }
.feature-inline-item strong { font-size: 1rem; }
.feature-inline-item span { color: var(--color-muted); font-size: 0.9rem; }

/* ============ GALLERY LAYOUTS ============ */
.gallery-masonry-grid {
    column-count: 3; column-gap: 1.5rem;
}
.gallery-masonry-item {
    break-inside: avoid; margin: 0 0 1.5rem; border-radius: var(--radius); overflow: hidden;
    box-shadow: var(--card-shadow);
}
.gallery-masonry-item[data-span="tall"] .gallery-placeholder { aspect-ratio: 3/4; }
.gallery-masonry-item[data-span="normal"] .gallery-placeholder { aspect-ratio: 4/3; }
.gallery-masonry-item img { width: 100%; display: block; }
.gallery-masonry-item .gallery-placeholder {
    display: flex; align-items: center; justify-content: center;
    background: linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 25%, var(--color-background)), color-mix(in srgb, var(--color-accent) 25%, var(--color-background)));
    color: var(--color-muted); font-weight: 600;
}

.gallery-showcase-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 1.5rem; }
.gallery-showcase-hero { margin: 0; border-radius: var(--radius); overflow: hidden; box-shadow: var(--card-shadow); aspect-ratio: 4/3; }
.gallery-showcase-hero img, .gallery-showcase-hero .gallery-placeholder { width: 100%; height: 100%; object-fit: cover; }
.gallery-showcase-thumbs { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
.gallery-showcase-thumb { margin: 0; border-radius: var(--radius); overflow: hidden; box-shadow: var(--card-shadow); aspect-ratio: 1; }
.gallery-showcase-thumb img, .gallery-showcase-thumb .gallery-placeholder { width: 100%; height: 100%; object-fit: cover; }

/* ============ TESTIMONIALS LAYOUTS ============ */
.testimonial-carousel { max-width: 800px; margin: 0 auto; position: relative; min-height: 320px; }
.testimonial-large {
    display: none; padding: 3rem; text-align: center;
    background: var(--color-card); border-radius: var(--radius);
    border: var(--card-border); box-shadow: var(--card-shadow);
    animation: fadeInUp 0.5s ease;
}
.testimonial-large.active { display: block; }
.testimonial-large-quote { font-size: 5rem; line-height: 0.5; color: var(--color-primary); opacity: 0.5; margin-bottom: 1rem; font-family: serif; }
.testimonial-large-text { font-size: 1.3rem; line-height: 1.6; font-style: italic; margin-bottom: 2rem; color: var(--color-text); }
.testimonial-large-author { display: flex; gap: 1rem; align-items: center; justify-content: center; }
.testimonial-large-avatar {
    width: 60px; height: 60px; border-radius: 50%;
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    color: #fff; font-size: 1.4rem; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
}
.testimonial-large-author > div { text-align: left; }
.testimonial-large-author strong { display: block; font-size: 1rem; }
.testimonial-large-author span { color: var(--color-muted); font-size: 0.9rem; }
.testimonial-dots { display: flex; gap: 8px; justify-content: center; margin-top: 1.5rem; }
.testimonial-dot {
    width: 10px; height: 10px; border-radius: 50%; border: 0;
    background: var(--color-border); cursor: pointer; padding: 0;
    transition: background var(--transition), transform var(--transition);
}
.testimonial-dot.active { background: var(--color-primary); transform: scale(1.3); }

.testimonials-compact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; }
.testimonial-compact {
    padding: 1.5rem; background: var(--color-card); border-radius: var(--radius);
    border: var(--card-border); box-shadow: var(--card-shadow);
}
.testimonial-compact .testimonial-text { font-size: 0.95rem; margin-bottom: 1rem; line-height: 1.5; }
.testimonial-compact .testimonial-author strong { display: block; font-size: 0.95rem; }
.testimonial-compact .testimonial-author span { color: var(--color-muted); font-size: 0.85rem; }

/* ============ TEAM LAYOUTS ============ */
.team-detailed-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; }
.team-detailed-card {
    display: flex; gap: 1.5rem; align-items: flex-start;
    padding: 2rem; background: var(--color-card); border-radius: var(--radius);
    border: var(--card-border); box-shadow: var(--card-shadow);
    transition: transform var(--transition), box-shadow var(--transition);
}
.team-detailed-card:hover { transform: translateY(-4px); box-shadow: var(--card-shadow-hover); }
.team-detailed-photo {
    width: 90px; height: 90px; border-radius: 50%; flex-shrink: 0;
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    color: #fff; font-size: 2rem; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
}
.team-detailed-body h3 { margin: 0 0 0.25rem; font-size: 1.2rem; }

.team-compact-row { display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: center; }
.team-compact-item {
    display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
    padding: 1rem; min-width: 140px;
}
.team-compact-photo {
    width: 70px; height: 70px; border-radius: 50%;
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    color: #fff; font-size: 1.5rem; font-weight: 700;
    display: flex; align-items: center; justify-content: center; margin-bottom: 0.5rem;
}
.team-compact-item strong { font-size: 0.95rem; text-align: center; }
.team-compact-item span { color: var(--color-muted); font-size: 0.85rem; text-align: center; }

/* ============ PRICING LAYOUTS ============ */
.pricing-minimal-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; max-width: 1100px; margin: 0 auto; }
.pricing-minimal-card {
    padding: 2rem; background: transparent; border-radius: var(--radius);
    border: 1px solid var(--color-border); position: relative;
    transition: border-color var(--transition), transform var(--transition);
}
.pricing-minimal-card:hover { border-color: var(--color-primary); transform: translateY(-3px); }
.pricing-minimal-card.featured { border-color: var(--color-primary); border-width: 2px; }
.pricing-minimal-card h3 { margin-bottom: 1rem; font-size: 1.2rem; }
.price-minimal { font-size: 2.5rem; font-weight: 800; margin-bottom: 1.5rem; line-height: 1; }
.price-minimal span { font-size: 1rem; color: var(--color-muted); font-weight: 400; }
.features-minimal { list-style: none; padding: 0; margin: 0 0 1.5rem; }
.features-minimal li { padding: 0.5rem 0; padding-left: 1.5rem; position: relative; color: var(--color-muted); }
.features-minimal li::before { content: "✓"; position: absolute; left: 0; color: var(--color-primary); font-weight: 700; }

.pricing-table-wrap { overflow-x: auto; max-width: 1100px; margin: 0 auto; }
.pricing-table { width: 100%; border-collapse: collapse; min-width: 600px; }
.pricing-table thead th {
    padding: 1.5rem 1rem; text-align: center; font-weight: 600;
    border-bottom: 2px solid var(--color-border); position: relative;
}
.pricing-table thead th:first-child { text-align: left; }
.pricing-table .pricing-table-name { font-size: 1.1rem; margin-bottom: 0.5rem; }
.pricing-table .pricing-table-price { font-size: 1.6rem; font-weight: 800; }
.pricing-table .pricing-table-price span { font-size: 0.85rem; color: var(--color-muted); font-weight: 400; }
.pricing-table tbody td { padding: 1rem; text-align: center; border-bottom: 1px solid var(--color-border); }
.pricing-table tbody td.feature-name { text-align: left; color: var(--color-text); font-weight: 500; }
.pricing-table .featured-col { background: color-mix(in srgb, var(--color-primary) 6%, transparent); }
.pricing-table .check { color: var(--color-primary); font-weight: 700; font-size: 1.2rem; }
.pricing-table .dash { color: var(--color-muted); }
.pricing-table .badge { position: absolute; top: 0; left: 50%; transform: translate(-50%, -50%); }

/* ============ CTA LAYOUTS ============ */
.cta-split .cta-split-grid { display: grid; grid-template-columns: 1.5fr auto; gap: 2rem; align-items: center; }
.cta-split .cta-split-text h2 { margin-bottom: 0.5rem; }
.cta-split .cta-split-text p { margin: 0; opacity: 0.9; }
.cta-split .cta-split-actions { display: flex; gap: 1rem; flex-wrap: wrap; }

.cta-banner { padding: 3rem 0; }
.cta-banner .cta-banner-wrap {
    display: flex; gap: 2rem; align-items: center; justify-content: space-between;
    padding: 2rem 3rem; border-radius: var(--radius);
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    color: #fff;
}
.cta-banner .cta-banner-text h2 { margin-bottom: 0.25rem; font-size: 1.5rem; }
.cta-banner .cta-banner-text p { margin: 0; opacity: 0.95; }

/* ============ PROCESS ============ */
.process-steps-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 2rem; position: relative; }
.process-step {
    text-align: center; padding: 2rem 1.5rem; background: var(--color-card); border-radius: var(--radius);
    border: var(--card-border); box-shadow: var(--card-shadow); position: relative;
    transition: transform var(--transition), box-shadow var(--transition);
}
.process-step:hover { transform: translateY(-4px); box-shadow: var(--card-shadow-hover); }
.process-step-number {
    width: 56px; height: 56px; border-radius: 50%;
    background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
    color: #fff; font-size: 1.5rem; font-weight: 800;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1.25rem;
}
.process-step h3 { margin-bottom: 0.5rem; font-size: 1.15rem; }
.process-step p { color: var(--color-muted); margin: 0; font-size: 0.95rem; }

.process-vertical-list { max-width: 750px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.5rem; position: relative; }
.process-vertical-list::before {
    content: ''; position: absolute; left: 28px; top: 28px; bottom: 28px;
    width: 2px; background: var(--color-border);
}
.process-vertical-item { display: flex; gap: 1.5rem; align-items: flex-start; position: relative; }
.process-vertical-number {
    width: 56px; height: 56px; border-radius: 50%; flex-shrink: 0;
    background: var(--color-primary); color: #fff;
    font-size: 1.1rem; font-weight: 800;
    display: flex; align-items: center; justify-content: center;
    z-index: 1; position: relative;
}
.process-vertical-body { padding-top: 0.5rem; }
.process-vertical-body h3 { margin-bottom: 0.5rem; font-size: 1.2rem; }
.process-vertical-body p { color: var(--color-muted); margin: 0; }

/* ============ COMPARISON ============ */
.comparison-table-wrap { overflow-x: auto; max-width: 900px; margin: 0 auto; }
.comparison-table { width: 100%; border-collapse: collapse; min-width: 500px; }
.comparison-table th { padding: 1rem; text-align: center; font-weight: 600; border-bottom: 2px solid var(--color-border); }
.comparison-table th:first-child { text-align: left; }
.comparison-table th.us-col { color: var(--color-primary); font-size: 1.1rem; }
.comparison-table tbody td { padding: 1rem; text-align: center; border-bottom: 1px solid var(--color-border); }
.comparison-table td.feature-name { text-align: left; font-weight: 500; }
.comparison-table td.us-col { background: color-mix(in srgb, var(--color-primary) 6%, transparent); color: var(--color-text); font-weight: 500; }
.comparison-table td.them-col { color: var(--color-muted); }
.comparison-table .check { color: var(--color-primary); font-weight: 700; margin-right: 0.5rem; }

/* ============ BANNER ============ */
.banner-section { padding: 2rem 0; background: var(--color-surface); }
.banner-section .banner-wrap {
    display: flex; gap: 2rem; align-items: center; justify-content: space-between;
    flex-wrap: wrap; padding: 1.5rem 2rem; border-radius: var(--radius);
    background: linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 15%, var(--color-background)), color-mix(in srgb, var(--color-accent) 15%, var(--color-background)));
    border: 1px solid color-mix(in srgb, var(--color-primary) 30%, transparent);
}
.banner-section .banner-text h3 { margin: 0 0 0.25rem; font-size: 1.25rem; }
.banner-section .banner-text p { margin: 0; color: var(--color-muted); }

/* ============ LOCATIONS ============ */
.locations-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
.location-card {
    padding: 2rem; background: var(--color-card); border-radius: var(--radius);
    border: var(--card-border); box-shadow: var(--card-shadow);
    transition: transform var(--transition), box-shadow var(--transition);
}
.location-card:hover { transform: translateY(-4px); box-shadow: var(--card-shadow-hover); }
.location-icon { font-size: 2rem; margin-bottom: 1rem; }
.location-card h3 { margin-bottom: 0.75rem; }
.location-address { color: var(--color-text); margin-bottom: 0.75rem; font-weight: 500; }
.location-phone, .location-hours { color: var(--color-muted); margin-bottom: 0.5rem; font-size: 0.95rem; }
.location-phone a { color: inherit; text-decoration: none; transition: color var(--transition); }
.location-phone a:hover { color: var(--color-primary); }
.location-map { margin: -2rem -2rem 1.25rem; border-radius: var(--radius) var(--radius) 0 0; overflow: hidden; aspect-ratio: 16 / 9; }
.location-map iframe { width: 100%; height: 100%; border: 0; display: block; }

/* ============ AWARDS ============ */
.awards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; }
.award-card {
    text-align: center; padding: 2rem 1.5rem; background: var(--color-card); border-radius: var(--radius);
    border: var(--card-border); box-shadow: var(--card-shadow);
    transition: transform var(--transition);
}
.award-card:hover { transform: translateY(-4px); }
.award-icon { font-size: 2.5rem; margin-bottom: 0.75rem; }
.award-year {
    display: inline-block; padding: 4px 12px; margin-bottom: 0.75rem;
    background: color-mix(in srgb, var(--color-primary) 15%, transparent);
    color: var(--color-primary); border-radius: 999px;
    font-size: 0.8rem; font-weight: 700; letter-spacing: 0.05em;
}
.award-card h3 { margin-bottom: 0.5rem; font-size: 1.1rem; }
.award-card p { color: var(--color-muted); margin: 0; font-size: 0.9rem; }

/* ============ COUNTDOWN ============ */
.countdown-section { text-align: center; }
.countdown-grid { display: flex; justify-content: center; gap: 1.5rem; flex-wrap: wrap; }
.countdown-item {
    min-width: 100px; padding: 1.5rem 1rem; background: var(--color-card);
    border: var(--card-border); border-radius: var(--radius); box-shadow: var(--card-shadow);
}
.countdown-value { display: block; font-family: var(--font-heading); font-size: clamp(2rem, 4vw, 3rem); font-weight: 700; color: var(--color-primary); line-height: 1; }
.countdown-label { display: block; margin-top: 0.5rem; font-size: 0.85rem; color: var(--color-muted); text-transform: uppercase; letter-spacing: 0.05em; }
.countdown-action { margin-top: 2.5rem; }

/* ============ PRICING TOGGLE ============ */
.pricing-period-switch { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-bottom: 3rem; }
.pricing-period-label { font-weight: 600; color: var(--color-muted); transition: color var(--transition); }
.pricing-period-label small { font-weight: 500; opacity: 0.8; }
.pricing-switch-btn {
    position: relative; width: 52px; height: 28px; border-radius: 999px; border: 0; cursor: pointer;
    background: var(--color-border); flex-shrink: 0; transition: background var(--transition);
}
.pricing-switch-knob {
    position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%;
    background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.2); transition: transform var(--transition);
}
.pricing-switch-btn[aria-checked="true"] { background: var(--color-primary); }
.pricing-switch-btn[aria-checked="true"] .pricing-switch-knob { transform: translateX(24px); }
.pricing-period-switch:not(.is-yearly) [data-period-label="monthly"] { color: var(--color-text); }
.pricing-period-switch.is-yearly [data-period-label="yearly"] { color: var(--color-text); }

/* ============ АДАПТИВ ДЛЯ НОВЫХ LAYOUTS ============ */
@media (max-width: 900px) {
    .hero-split { grid-template-columns: 1fr; gap: 2rem; text-align: center; }
    .hero-section.hero-split-right .hero-split { direction: ltr; }
    .hero-split .hero-content { text-align: center; }
    .hero-split .hero-actions { justify-content: center; }
    .hero-visual { height: 280px; }
    .about-grid, .about-image-grid { grid-template-columns: 1fr; gap: 2rem; }
    .about-image-side { height: 280px; }
    .feature-alt-row { grid-template-columns: 1fr; gap: 1.5rem; }
    .feature-alt-row[data-side="right"] { direction: ltr; }
    .feature-alt-visual { height: 200px; }
    .features-inline-list { grid-template-columns: 1fr; }
    .gallery-masonry-grid { column-count: 2; }
    .gallery-showcase-grid { grid-template-columns: 1fr; }
    .cta-split .cta-split-grid { grid-template-columns: 1fr; text-align: center; }
    .cta-split .cta-split-actions { justify-content: center; }
    .cta-banner .cta-banner-wrap { flex-direction: column; text-align: center; padding: 1.5rem; }
    .banner-section .banner-wrap { flex-direction: column; text-align: center; }
}
@media (max-width: 560px) {
    .gallery-masonry-grid { column-count: 1; }
    .team-detailed-card { flex-direction: column; align-items: center; text-align: center; }
}

/* ============ АДАПТИВ ============ */
@media (max-width: 900px) {
    .timeline::before { left: 24px; }
    .timeline-item { width: 100%; padding-left: 64px; padding-right: 0; text-align: left !important; }
    .timeline-item[data-side="left"], .timeline-item[data-side="right"] { left: 0; text-align: left; }
    .timeline-item[data-side="left"] .timeline-dot, .timeline-item[data-side="right"] .timeline-dot { left: 15px; right: auto; }
}

@media (max-width: 768px) {
    .nav-toggle { display: block; }
    .nav-menu {
        position: absolute; top: 100%; left: 0; right: 0;
        background: var(--color-background); border-top: 1px solid var(--color-border);
        flex-direction: column; gap: 0; padding: 1rem 0;
        max-height: 0; overflow: hidden; transition: max-height var(--transition);
    }
    .nav-menu.open { max-height: 500px; }
    .nav-menu li { width: 100%; text-align: center; padding: 0.75rem; }
    .pricing-card.featured { transform: scale(1); }
    .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 2rem; }
    .cta-buttons { flex-direction: column; align-items: stretch; }
    .newsletter-form { flex-direction: column; }
    .section-header { margin-bottom: 2.5rem; }
}

/* ============================================================
   ЭФФЕКТЫ: курсоры, фоны, анимации, hover, карточки
   ============================================================ */

/* === Курсоры === */
${cursorPreset === 'emoji' ? `
html, body { cursor: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><text x='0' y='26' font-size='24'>${encodeURIComponent(cursorEmoji)}</text></svg>") 4 4, auto; }
a, button, [role="button"], input, textarea, select, label { cursor: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><text x='0' y='26' font-size='24'>${encodeURIComponent(cursorEmoji)}</text></svg>") 4 4, pointer; }
` : ''}
${cursorPreset === 'dot' ? `
@media (pointer: fine) {
    html { cursor: none; }
    body { cursor: none; }
    a, button, [role="button"], input, textarea, select, label { cursor: none; }
    .custom-cursor-dot, .custom-cursor-ring {
        position: fixed; top: 0; left: 0;
        pointer-events: none; z-index: 9999;
        transform: translate(-50%, -50%);
        transition: opacity 0.2s;
    }
    .custom-cursor-dot {
        width: 8px; height: 8px; border-radius: 50%;
        background: var(--color-primary);
        transition: transform 0.08s linear, background 0.2s;
    }
    .custom-cursor-ring {
        width: 36px; height: 36px; border-radius: 50%;
        border: 2px solid var(--color-primary);
        transition: transform 0.18s ease-out, width 0.2s, height 0.2s, border-color 0.2s, opacity 0.2s;
    }
    .custom-cursor-ring.is-hovering {
        width: 54px; height: 54px;
        border-color: var(--color-accent);
        background: color-mix(in srgb, var(--color-primary) 12%, transparent);
    }
    .custom-cursor-dot.is-hovering {
        background: var(--color-accent);
    }
}
` : ''}
${cursorPreset === 'glow' ? `
@media (pointer: fine) {
    .cursor-glow {
        position: fixed; top: 0; left: 0;
        width: 300px; height: 300px; pointer-events: none;
        border-radius: 50%; z-index: 9999;
        background: radial-gradient(circle, color-mix(in srgb, var(--color-primary) 35%, transparent), transparent 70%);
        transform: translate(-50%, -50%);
        transition: transform 0.12s ease-out;
        mix-blend-mode: screen;
    }
    [data-theme="dark"] .cursor-glow { mix-blend-mode: lighten; }
}
` : ''}

/* === Фоны (общие классы для секций) === */
.bg-none { background: transparent; }
.bg-gradient {
    background: linear-gradient(135deg,
        color-mix(in srgb, var(--color-primary) 12%, var(--color-background)),
        color-mix(in srgb, var(--color-accent) 12%, var(--color-background)));
}
.bg-mesh-gradient {
    background:
        radial-gradient(at 20% 20%, color-mix(in srgb, var(--color-primary) 30%, transparent), transparent 50%),
        radial-gradient(at 80% 30%, color-mix(in srgb, var(--color-accent) 28%, transparent), transparent 50%),
        radial-gradient(at 60% 80%, color-mix(in srgb, var(--color-secondary) 25%, transparent), transparent 50%),
        var(--color-background);
}
.bg-blobs { position: relative; overflow-x: hidden; isolation: isolate; }
.bg-blobs::before, .bg-blobs::after {
    content: ''; position: absolute; z-index: -1; border-radius: 50%;
    filter: blur(80px); opacity: 0.55;
}
.bg-blobs::before {
    width: 360px; height: 360px; top: -80px; left: -80px;
    background: var(--color-primary);
}
.bg-blobs::after {
    width: 320px; height: 320px; bottom: -80px; right: -80px;
    background: var(--color-accent);
}
.bg-geometric {
    position: relative; overflow-x: hidden; isolation: isolate;
    background: var(--color-background);
}
.bg-geometric::before {
    content: ''; position: absolute; z-index: -1;
    inset: 0;
    background-image:
        linear-gradient(45deg, color-mix(in srgb, var(--color-primary) 18%, transparent) 25%, transparent 25%, transparent 75%, color-mix(in srgb, var(--color-primary) 18%, transparent) 75%),
        linear-gradient(45deg, color-mix(in srgb, var(--color-accent) 15%, transparent) 25%, transparent 25%, transparent 75%, color-mix(in srgb, var(--color-accent) 15%, transparent) 75%);
    background-size: 80px 80px;
    background-position: 0 0, 40px 40px;
    opacity: 0.55;
}
.bg-dots {
    background-color: var(--color-background);
    background-image: radial-gradient(color-mix(in srgb, var(--color-text) 18%, transparent) 1.5px, transparent 1.5px);
    background-size: 24px 24px;
}
.bg-grid {
    background-color: var(--color-background);
    background-image:
        linear-gradient(to right, color-mix(in srgb, var(--color-text) 10%, transparent) 1px, transparent 1px),
        linear-gradient(to bottom, color-mix(in srgb, var(--color-text) 10%, transparent) 1px, transparent 1px);
    background-size: 40px 40px;
}
.bg-noise { position: relative; isolation: isolate; }
.bg-noise::before {
    content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence baseFrequency='0.9'/></filter><rect width='200' height='200' filter='url(%23n)' opacity='0.55'/></svg>");
    background-size: 200px 200px;
    opacity: 0.18;
    mix-blend-mode: multiply;
}
[data-theme="dark"] .bg-noise::before { mix-blend-mode: screen; opacity: 0.12; }

.bg-animated-gradient {
    background: linear-gradient(135deg,
        color-mix(in srgb, var(--color-primary) 22%, var(--color-background)),
        color-mix(in srgb, var(--color-accent) 22%, var(--color-background)),
        color-mix(in srgb, var(--color-secondary) 18%, var(--color-background)),
        color-mix(in srgb, var(--color-primary) 22%, var(--color-background)));
    background-size: 400% 400%;
    animation: bgFlow 18s ease infinite;
}
@keyframes bgFlow {
    0%, 100% { background-position: 0% 50%; }
    50%      { background-position: 100% 50%; }
}

.bg-animated-blobs { position: relative; overflow-x: hidden; isolation: isolate; }
.bg-animated-blobs::before, .bg-animated-blobs::after {
    content: ''; position: absolute; z-index: -1; border-radius: 50%;
    filter: blur(70px); opacity: 0.5;
    animation: blobDrift 22s ease-in-out infinite;
}
.bg-animated-blobs::before {
    width: 380px; height: 380px; top: -100px; left: -100px;
    background: var(--color-primary);
}
.bg-animated-blobs::after {
    width: 340px; height: 340px; bottom: -100px; right: -100px;
    background: var(--color-accent);
    animation-delay: -11s;
}
@keyframes blobDrift {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33%      { transform: translate(80px, 40px) scale(1.15); }
    66%      { transform: translate(-50px, 80px) scale(0.9); }
}

.bg-particles { position: relative; overflow-x: hidden; isolation: isolate; }
.bg-particles canvas {
    position: absolute; inset: 0; z-index: -1; pointer-events: none;
}

/* === Scroll-анимации (вариации reveal) === */
.reveal { opacity: 0; transition: opacity var(--anim-duration) ease, transform var(--anim-duration) ease, filter var(--anim-duration) ease; }
.reveal.visible { opacity: 1; transform: none; filter: none; }
${scrollAnim === 'fade-up' ? `
.reveal { transform: translateY(30px); }
` : ''}${scrollAnim === 'fade-in' ? `
.reveal { transform: none; }
` : ''}${scrollAnim === 'slide-in' ? `
.reveal { transform: translateX(-40px); }
.reveal:nth-child(even) { transform: translateX(40px); }
` : ''}${scrollAnim === 'scale-in' ? `
.reveal { transform: scale(0.92); }
` : ''}${scrollAnim === 'blur-in' ? `
.reveal { transform: none; filter: blur(12px); }
` : ''}${scrollAnim === 'rotate-in' ? `
.reveal { transform: rotate(-3deg) translateY(20px); }
` : ''}

/* === Hover-эффекты (применяются к .service-card, .feature-item, .pricing-card, .team-member и др.) === */
${hoverEffect === 'subtle' ? `
.service-card, .feature-item, .pricing-card, .team-member, .testimonial-card, .award-card, .location-card, .process-step, .service-numbered-card, .team-detailed-card {
    transition: transform var(--transition), border-color var(--transition);
}
.service-card:hover, .feature-item:hover, .pricing-card:hover, .team-member:hover, .testimonial-card:hover, .award-card:hover, .location-card:hover, .process-step:hover, .service-numbered-card:hover, .team-detailed-card:hover {
    transform: none;
    border-color: var(--color-primary);
    box-shadow: var(--card-shadow);
}
` : ''}${hoverEffect === 'lift' ? `
/* lift — стандарт, ничего дополнительного */
` : ''}${hoverEffect === 'tilt' ? `
.service-card, .feature-item, .pricing-card, .team-member, .testimonial-card, .award-card, .location-card, .process-step, .service-numbered-card, .team-detailed-card {
    transform-style: preserve-3d;
    transition: transform 0.2s ease-out, box-shadow var(--transition);
}
[data-tilt]:hover {
    transform: perspective(900px) rotateX(var(--tilt-rx, 0deg)) rotateY(var(--tilt-ry, 0deg)) translateZ(8px);
    box-shadow: var(--card-shadow-hover);
}
` : ''}${hoverEffect === 'glow' ? `
.service-card, .feature-item, .pricing-card, .team-member, .testimonial-card, .award-card, .location-card, .process-step, .service-numbered-card, .team-detailed-card {
    transition: transform var(--transition), box-shadow var(--transition);
}
.service-card:hover, .feature-item:hover, .pricing-card:hover, .team-member:hover, .testimonial-card:hover, .award-card:hover, .location-card:hover, .process-step:hover, .service-numbered-card:hover, .team-detailed-card:hover {
    transform: translateY(-3px);
    box-shadow:
        0 0 0 1px color-mix(in srgb, var(--color-primary) 30%, transparent),
        0 0 25px color-mix(in srgb, var(--color-primary) 35%, transparent),
        0 12px 30px rgba(0,0,0,0.15);
}
` : ''}

/* === Card-эффекты (стиль поверхности) === */
${cardEffect === 'glass' ? `
.service-card, .feature-item, .pricing-card, .team-member, .testimonial-card, .award-card, .location-card, .process-step, .service-numbered-card, .team-detailed-card, .feature-inline-item, .service-list-item {
    background: color-mix(in srgb, var(--color-card) 50%, transparent) !important;
    backdrop-filter: blur(14px) saturate(140%);
    -webkit-backdrop-filter: blur(14px) saturate(140%);
    border: 1px solid color-mix(in srgb, var(--color-text) 12%, transparent) !important;
    box-shadow: 0 6px 30px rgba(0, 0, 0, 0.08) !important;
}
` : ''}${cardEffect === 'neumorphism' ? `
.service-card, .feature-item, .pricing-card, .team-member, .testimonial-card, .award-card, .location-card, .process-step, .service-numbered-card, .team-detailed-card {
    background: var(--color-background) !important;
    border: 0 !important;
    box-shadow:
        12px 12px 28px color-mix(in srgb, var(--color-text) 8%, transparent),
        -12px -12px 28px color-mix(in srgb, var(--color-background) 100%, transparent) !important;
}
[data-theme="dark"] .service-card, [data-theme="dark"] .feature-item, [data-theme="dark"] .pricing-card,
[data-theme="dark"] .team-member, [data-theme="dark"] .testimonial-card, [data-theme="dark"] .award-card,
[data-theme="dark"] .location-card, [data-theme="dark"] .process-step, [data-theme="dark"] .service-numbered-card,
[data-theme="dark"] .team-detailed-card {
    box-shadow:
        12px 12px 28px rgba(0, 0, 0, 0.4),
        -12px -12px 28px color-mix(in srgb, var(--color-background) 80%, white 20%) !important;
}
` : ''}

/* === Parallax-эффект для hero === */
${parallaxEnabled ? `
.hero-section[data-parallax] .blob {
    transition: transform 0.1s ease-out;
}
.hero-section[data-parallax] .hero-visual-shape {
    transition: transform 0.1s ease-out;
}
` : ''}

/* === Magnetic-эффект для кнопок (работает с курсором dot) === */
${cursorPreset === 'dot' ? `
[data-magnetic] { transition: transform 0.2s ease-out; }
` : ''}

/* === Полоса прогресса прокрутки === */
#scroll-progress {
    position: fixed; top: 0; left: 0; height: 3px; width: 0%;
    background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
    z-index: 1100; transition: width 0.1s linear;
}

/* === Плавающая кнопка связи (WhatsApp/Telegram) === */
.floating-contact-btn {
    position: fixed; z-index: 1050;
    width: 58px; height: 58px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.6rem; text-decoration: none; color: #fff;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
    transition: transform var(--transition), box-shadow var(--transition);
}
.floating-contact-btn:hover { transform: scale(1.08); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); }
.floating-contact-btn.is-bottom-right { bottom: 24px; right: 24px; }
.floating-contact-btn.is-bottom-left { bottom: 24px; left: 24px; }
.floating-contact-btn.is-whatsapp { background: #25d366; }
.floating-contact-btn.is-telegram { background: #2aabee; }

/* === Cookie consent banner === */
.cookie-consent {
    position: fixed; z-index: 9000;
    background: var(--color-card);
    color: var(--color-text);
    border: 1px solid var(--color-border);
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
    animation: cookieSlideIn 0.4s ease-out;
}
.cookie-consent[hidden] { display: none; }
.cookie-consent p { margin: 0 0 0.5rem; font-size: 0.92rem; line-height: 1.5; color: var(--color-text); }
.cookie-consent-link { color: var(--color-primary); text-decoration: underline; font-size: 0.85rem; }
.cookie-consent-actions { display: flex; gap: 8px; flex-shrink: 0; }
.cookie-consent-btn {
    padding: 8px 18px; font-size: 0.9rem; font-weight: 500;
    border-radius: var(--radius-button); cursor: pointer;
    font-family: inherit; border: 1px solid var(--color-border);
    background: transparent; color: var(--color-text);
    transition: background var(--transition), border-color var(--transition);
}
.cookie-consent-btn:hover { border-color: var(--color-primary); }
.cookie-consent-accept {
    background: var(--color-primary); color: #fff;
    border-color: var(--color-primary);
}
.cookie-consent-accept:hover {
    background: color-mix(in srgb, var(--color-primary) 80%, black);
    color: #fff;
}

/* Banner style: широкая полоса снизу */
.cookie-style-banner {
    bottom: 0; left: 0; right: 0;
    border-radius: 0;
    border-top: 1px solid var(--color-border);
    border-bottom: 0; border-left: 0; border-right: 0;
}
.cookie-style-banner .cookie-consent-inner {
    max-width: 1200px; margin: 0 auto;
    padding: 16px 24px;
    display: flex; align-items: center; gap: 20px;
    flex-wrap: wrap;
}
.cookie-style-banner .cookie-consent-text { flex: 1; min-width: 280px; }
.cookie-style-banner .cookie-consent-text p { margin-bottom: 0; }

/* Minimal style: маленькая плашка в углу */
.cookie-style-minimal {
    bottom: 16px; left: 16px;
    max-width: 380px;
    border-radius: var(--radius);
    animation: cookieSlideInLeft 0.4s ease-out;
}
.cookie-style-minimal .cookie-consent-inner {
    padding: 14px 16px;
}
.cookie-style-minimal .cookie-consent-text p { font-size: 0.85rem; }
.cookie-style-minimal .cookie-consent-actions { margin-top: 10px; }
.cookie-style-minimal .cookie-consent-btn { padding: 6px 14px; font-size: 0.85rem; }

/* Modal style: затемнение всего фона + окно по центру */
.cookie-style-modal {
    inset: 0; display: flex; align-items: center; justify-content: center;
    background: rgba(0, 0, 0, 0.55);
    backdrop-filter: blur(4px);
    border: 0; box-shadow: none;
    z-index: 9999;
}
.cookie-style-modal .cookie-consent-inner {
    background: var(--color-card);
    border-radius: var(--radius);
    padding: 32px 28px;
    max-width: 480px; width: 90%;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}
.cookie-style-modal .cookie-consent-text p { font-size: 1rem; margin-bottom: 1rem; }
.cookie-style-modal .cookie-consent-actions { margin-top: 1.25rem; justify-content: flex-end; }

@keyframes cookieSlideIn {
    from { transform: translateY(100%); opacity: 0; }
    to   { transform: translateY(0); opacity: 1; }
}
@keyframes cookieSlideInLeft {
    from { transform: translate(-20px, 20px); opacity: 0; }
    to   { transform: translate(0, 0); opacity: 1; }
}

@media (max-width: 640px) {
    .cookie-style-banner .cookie-consent-inner { padding: 14px 16px; }
    .cookie-style-banner .cookie-consent-actions { width: 100%; }
    .cookie-style-banner .cookie-consent-btn { flex: 1; }
    .cookie-style-minimal { left: 8px; right: 8px; max-width: none; }
}

@media (prefers-reduced-motion: reduce) {
    .bg-animated-gradient, .bg-animated-blobs::before, .bg-animated-blobs::after { animation: none !important; }
    .bg-particles canvas { display: none; }
    .custom-cursor-dot, .custom-cursor-ring, .cursor-glow { display: none !important; }
    html, body, * { cursor: auto !important; }
    *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
    .blob { animation: none; }
}
`;
}

module.exports = { generateCSS };
