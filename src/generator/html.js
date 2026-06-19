const { escapeHtml, escapeAttr } = require('../utils/escape');
const FONT_PRESETS = require('../data/fontPresets');
const BACKGROUND_PRESETS = require('../data/backgroundPresets');
const CURSOR_PRESETS = require('../data/cursorPresets');
const HOVER_EFFECTS = require('../data/hoverEffects');
const SCROLL_ANIMATIONS = require('../data/scrollAnimations');
const CARD_EFFECTS = require('../data/cardEffects');
const COOKIE_BANNER_STYLES = require('../data/cookieBannerStyles');
const { renderSection } = require('./sections');
const { renderFooter } = require('./footer');

function generateHTML(data) {
    const siteName = escapeHtml(data.siteName || 'Мой сайт');
    const year = new Date().getFullYear();
    const sections = (data.sections || []).map(renderSection).join('\n');

    const fontPreset = FONT_PRESETS[data.fontPreset] || FONT_PRESETS.sans;
    const fontHref = `https://fonts.googleapis.com/css2?family=${fontPreset.import}&display=swap`;

    // Эффекты: применяются как классы на body для удобства селекторов
    const effects = (data.effects && typeof data.effects === 'object') ? data.effects : {};
    const siteBg = (data.siteBackground && data.siteBackground in BACKGROUND_PRESETS) ? data.siteBackground : 'none';
    const cursorPreset = (effects.cursor && effects.cursor in CURSOR_PRESETS) ? effects.cursor : 'default';
    const parallaxEnabled = effects.parallax !== false;
    const hoverEffect = (effects.hover && effects.hover in HOVER_EFFECTS) ? effects.hover : 'lift';
    const scrollAnim = (effects.scrollAnimation && effects.scrollAnimation in SCROLL_ANIMATIONS) ? effects.scrollAnimation : 'fade-up';
    const cardEffect = (effects.cards && effects.cards in CARD_EFFECTS) ? effects.cards : 'flat';
    const scrollProgressEnabled = effects.scrollProgress === true;

    // SEO
    const seo = (data.seo && typeof data.seo === 'object') ? data.seo : {};
    const description = escapeAttr(seo.description || ('Узнайте больше о ' + (data.siteName || 'нашем проекте')));
    const keywords = escapeAttr(seo.keywords || '');
    const author = escapeAttr(seo.author || '');
    const ogImage = escapeAttr(seo.ogImage || '');
    const ogType = escapeAttr(seo.ogType || 'website');
    const twitterCard = escapeAttr(seo.twitterCard || 'summary_large_image');
    const canonicalUrl = escapeAttr(seo.canonicalUrl || '');
    const robots = escapeAttr(seo.robots || 'index, follow');
    const themeColor = escapeAttr(seo.themeColor || (data.colors && data.colors.primary) || '#3498db');
    const favicon = escapeAttr(seo.favicon || ''); // путь к favicon
    const lang = escapeAttr(seo.lang || 'ru');
    const ogLocale = seo.lang === 'en' ? 'en_US' : 'ru_RU';

    // Интеграции: аналитика и плавающая кнопка связи
    const integrations = (data.integrations && typeof data.integrations === 'object') ? data.integrations : {};
    const analytics = (integrations.analytics && typeof integrations.analytics === 'object') ? integrations.analytics : {};
    const gaId = escapeAttr(analytics.gaId || '');
    const yandexMetrikaId = escapeAttr(analytics.yandexMetrikaId || '');
    const contactButton = (integrations.contactButton && typeof integrations.contactButton === 'object') ? integrations.contactButton : { enabled: false };
    const contactEnabled = contactButton.enabled === true && contactButton.value;
    const contactType = contactButton.type === 'telegram' ? 'telegram' : 'whatsapp';
    const contactPosition = contactButton.position === 'bottom-left' ? 'bottom-left' : 'bottom-right';
    const contactHref = contactType === 'telegram'
        ? `https://t.me/${escapeAttr(String(contactButton.value || '').replace(/^@/, ''))}`
        : `https://wa.me/${escapeAttr(String(contactButton.value || '').replace(/[^\d]/g, ''))}${contactButton.message ? `?text=${encodeURIComponent(contactButton.message)}` : ''}`;
    const contactIcon = contactType === 'telegram' ? '✈' : '💬';
    const contactLabel = contactType === 'telegram' ? 'Написать в Telegram' : 'Написать в WhatsApp';

    // Cookie banner
    const cookie = (data.cookie && typeof data.cookie === 'object') ? data.cookie : { enabled: false };
    const cookieEnabled = cookie.enabled === true;
    const cookieStyle = (cookie.style && cookie.style in COOKIE_BANNER_STYLES) ? cookie.style : 'banner';
    const cookieMessage = escapeHtml(cookie.message || 'Мы используем cookie для улучшения работы сайта. Продолжая использовать сайт, вы соглашаетесь с этим.');
    const cookieAcceptText = escapeHtml(cookie.acceptText || 'Принять');
    const cookieDeclineText = escapeHtml(cookie.declineText || 'Отказаться');
    const cookiePrivacyUrl = escapeAttr(cookie.privacyUrl || '');
    const cookiePrivacyText = escapeHtml(cookie.privacyText || 'Политика конфиденциальности');

    const bodyClasses = [
        siteBg !== 'none' ? `bg-${siteBg}` : '',
        `has-cursor-${cursorPreset}`,
        `hover-${hoverEffect}`,
        `cards-${cardEffect}`,
        `scroll-anim-${scrollAnim}`
    ].filter(Boolean).join(' ');

    return `<!DOCTYPE html>
<html lang="${lang}" data-theme="light"
      data-cursor="${cursorPreset}"
      data-parallax="${parallaxEnabled ? 'on' : 'off'}"
      data-hover="${hoverEffect}"
      data-site-bg="${siteBg}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${siteName}</title>
    <meta name="description" content="${description}">
    ${keywords ? `<meta name="keywords" content="${keywords}">` : ''}
    ${author ? `<meta name="author" content="${author}">` : ''}
    <meta name="robots" content="${robots}">
    <meta name="theme-color" content="${themeColor}">
    ${canonicalUrl ? `<link rel="canonical" href="${canonicalUrl}">` : ''}

    <!-- Open Graph (Facebook, Telegram, VK) -->
    <meta property="og:type" content="${ogType}">
    <meta property="og:title" content="${siteName}">
    <meta property="og:description" content="${description}">
    <meta property="og:locale" content="${ogLocale}">
    ${canonicalUrl ? `<meta property="og:url" content="${canonicalUrl}">` : ''}
    ${ogImage ? `<meta property="og:image" content="${ogImage}">` : ''}

    <!-- Twitter Card -->
    <meta name="twitter:card" content="${twitterCard}">
    <meta name="twitter:title" content="${siteName}">
    <meta name="twitter:description" content="${description}">
    ${ogImage ? `<meta name="twitter:image" content="${ogImage}">` : ''}

    ${favicon ? `<link rel="icon" href="${favicon}">` : `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="' + (data.colors && data.colors.primary || '#3498db') + '"/></svg>')}">`}

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="${fontHref}">
    <link rel="stylesheet" href="style.css">

    <!-- JSON-LD structured data -->
    <script type="application/ld+json">
    ${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: data.siteName || 'Мой сайт',
        description: seo.description || ('Узнайте больше о ' + (data.siteName || 'нашем проекте')),
        ...(canonicalUrl ? { url: canonicalUrl } : {}),
        ...(seo.author ? { author: { '@type': 'Person', name: seo.author } } : {})
    }, null, 2).replace(/</g, '\\u003c')}
    </script>

    ${gaId ? `<!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>
    <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${gaId}');
    </script>` : ''}
    ${yandexMetrikaId ? `<!-- Yandex.Metrika -->
    <script>
    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
    (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
    ym(${yandexMetrikaId}, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true });
    </script>
    <noscript><div><img src="https://mc.yandex.ru/watch/${yandexMetrikaId}" style="position:absolute; left:-9999px;" alt="" /></div></noscript>` : ''}
</head>
<body class="${bodyClasses}">
    ${cursorPreset === 'dot' ? '<div class="custom-cursor-ring" aria-hidden="true"></div><div class="custom-cursor-dot" aria-hidden="true"></div>' : ''}
    ${cursorPreset === 'glow' ? '<div class="cursor-glow" aria-hidden="true"></div>' : ''}
    ${siteBg === 'particles' ? '<canvas id="bg-particles-canvas" aria-hidden="true"></canvas>' : ''}
    ${scrollProgressEnabled ? '<div id="scroll-progress" aria-hidden="true"></div>' : ''}
    <a href="#main" class="skip-link">Перейти к содержимому</a>
    <nav class="navbar" aria-label="Основная навигация">
        <div class="container">
            <a href="#" class="logo">${siteName}</a>
            <button class="nav-toggle" aria-label="Открыть меню" aria-expanded="false" aria-controls="nav-menu">
                <span></span><span></span><span></span>
            </button>
            <ul class="nav-menu" id="nav-menu">
                ${(data.sections || []).map(s => `<li><a href="#${escapeHtml(s.id)}">${escapeHtml(s.title || '')}</a></li>`).join('\n                ')}
            </ul>
            ${data.darkModeToggle !== false ? `
            <button class="theme-toggle" aria-label="Переключить тему">
                <span class="theme-toggle-icon theme-toggle-sun">☀</span>
                <span class="theme-toggle-icon theme-toggle-moon">☾</span>
            </button>` : ''}
        </div>
    </nav>

    <main id="main">
${sections}
    </main>

    <footer class="footer footer-${escapeHtml(data.footer && data.footer.layout ? data.footer.layout : 'simple')}">
${renderFooter(data, siteName, year)}
    </footer>

${cookieEnabled ? `    <div id="cookie-consent" class="cookie-consent cookie-style-${cookieStyle}" role="dialog" aria-live="polite" aria-label="Согласие на использование cookie" hidden>
        <div class="cookie-consent-inner">
            <div class="cookie-consent-text">
                <p>${cookieMessage}</p>
                ${cookiePrivacyUrl ? `<a href="${cookiePrivacyUrl}" class="cookie-consent-link" target="_blank" rel="noopener">${cookiePrivacyText}</a>` : ''}
            </div>
            <div class="cookie-consent-actions">
                <button type="button" class="cookie-consent-btn cookie-consent-decline" data-cookie-action="decline">${cookieDeclineText}</button>
                <button type="button" class="cookie-consent-btn cookie-consent-accept" data-cookie-action="accept">${cookieAcceptText}</button>
            </div>
        </div>
    </div>
` : ''}
    ${contactEnabled ? `<a href="${contactHref}" class="floating-contact-btn is-${contactType} is-${contactPosition}" target="_blank" rel="noopener" aria-label="${contactLabel}" title="${contactLabel}">${contactIcon}</a>` : ''}
    <script src="script.js"></script>
</body>
</html>`;
}

module.exports = { generateHTML };
