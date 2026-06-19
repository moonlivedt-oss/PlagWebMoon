const { contrastRatio } = require('../utils/color');

function analyzeAccessibility(data) {
    const issues = [];
    const c = data.colors || {};

    // 1. Контраст основного текста на фоне
    const ratioTextBg = contrastRatio(c.text, c.background);
    if (ratioTextBg !== null) {
        if (ratioTextBg < 4.5) {
            issues.push({
                level: ratioTextBg < 3 ? 'error' : 'warning',
                area: 'Цвета',
                title: 'Низкий контраст текста и фона',
                detail: `Соотношение ${ratioTextBg.toFixed(2)}:1. WCAG AA требует минимум 4.5:1 для обычного текста. Сделайте текст темнее или фон светлее.`
            });
        }
    }

    // 2. Контраст primary на background (кнопки)
    const ratioPriBg = contrastRatio('#ffffff', c.primary);
    if (ratioPriBg !== null && ratioPriBg < 4.5) {
        const ratioPriBlack = contrastRatio('#000000', c.primary);
        issues.push({
            level: 'warning',
            area: 'Цвета',
            title: 'Слабый контраст белого текста на основном цвете',
            detail: `Соотношение ${ratioPriBg.toFixed(2)}:1 — кнопки с белым текстом будут плохо читаться. ${ratioPriBlack > ratioPriBg ? 'Лучше использовать тёмный текст на этом цвете.' : 'Сделайте основной цвет насыщеннее.'}`
        });
    }

    // 3. Контраст accent на background
    const ratioAccBg = contrastRatio(c.accent, c.background);
    if (ratioAccBg !== null && ratioAccBg < 3) {
        issues.push({
            level: 'info',
            area: 'Цвета',
            title: 'Акцентный цвет почти сливается с фоном',
            detail: `Соотношение ${ratioAccBg.toFixed(2)}:1. Акцент должен быть достаточно ярким, чтобы выделяться. WCAG рекомендует минимум 3:1 для крупных элементов и иконок.`
        });
    }

    // 4. SEO description присутствует
    const seo = data.seo || {};
    if (!seo.description || seo.description.trim().length < 50) {
        issues.push({
            level: 'warning',
            area: 'SEO',
            title: 'Слишком короткое описание сайта',
            detail: seo.description ? `Описание всего ${seo.description.length} символов. Рекомендуется 120–160 символов — это влияет на отображение в поиске.` : 'Не задано meta description. Поисковики возьмут случайный текст со страницы.'
        });
    } else if (seo.description.length > 200) {
        issues.push({
            level: 'info',
            area: 'SEO',
            title: 'Description слишком длинный',
            detail: `${seo.description.length} символов. Google обрежет описание после ~160. Сократите до самого главного.`
        });
    }

    // 5. SEO: предупреждение если нет OG-image
    if (!seo.ogImage) {
        issues.push({
            level: 'info',
            area: 'SEO',
            title: 'Не задан OG-image',
            detail: 'При шеринге в соцсетях (Telegram, WhatsApp, Facebook) сайт будет без превью-картинки. Добавьте URL картинки 1200×630px.'
        });
    }

    // 6. Lang атрибут
    if (seo.lang && !/^[a-z]{2}(-[A-Z]{2})?$/.test(seo.lang)) {
        issues.push({
            level: 'warning',
            area: 'Accessibility',
            title: 'Неверный формат языка',
            detail: `"${seo.lang}" — должен быть ISO-код (например ru, en, es) или с регионом (ru-RU, en-US).`
        });
    }

    // 7. Картинки в галерее без alt (поле label)
    const sections = data.sections || [];
    sections.forEach((s, i) => {
        if (s.type === 'gallery') {
            const items = (s.content && s.content.items) || [];
            const noAlt = items.filter(item => item && item.url && (!item.label || !item.label.trim()));
            if (noAlt.length > 0) {
                issues.push({
                    level: 'warning',
                    area: 'Accessibility',
                    title: `Изображения без описания в галерее "${s.title || ('секция ' + (i + 1))}"`,
                    detail: `${noAlt.length} изображений без alt-текста (поле "Подпись"). Это критично для скринридеров и SEO. Добавьте короткое описание каждой картинке.`
                });
            }
        }
    });

    // 8. Hero без подзаголовка / CTA
    const hero = sections.find(s => s.type === 'hero');
    if (hero) {
        const hc = hero.content || {};
        if (!hc.title || !hc.title.trim()) {
            issues.push({
                level: 'error',
                area: 'Контент',
                title: 'У hero-секции нет заголовка',
                detail: 'H1 — самый важный элемент страницы. Без него сайт сложно понять и поисковику, и пользователю.'
            });
        }
    }

    // 9. Нет ни одной секции с контактами / формой
    const hasContact = sections.some(s => ['contact', 'form', 'newsletter', 'locations'].includes(s.type));
    if (sections.length > 2 && !hasContact) {
        issues.push({
            level: 'info',
            area: 'Контент',
            title: 'Нет способа связаться',
            detail: 'На сайте нет ни одной секции с контактами, формой обратной связи или адресами. Пользователи не смогут вам написать.'
        });
    }

    // 10. Cookie banner: проверка privacyUrl
    if (data.cookie && data.cookie.enabled && !data.cookie.privacyUrl) {
        issues.push({
            level: 'info',
            area: 'Юридическое',
            title: 'Cookie-баннер без ссылки на политику конфиденциальности',
            detail: 'Для соответствия GDPR/ФЗ-152 пользователь должен иметь возможность ознакомиться с политикой. Добавьте URL.'
        });
    }

    // 11. Pricing без выделенного плана
    const pricing = sections.find(s => s.type === 'pricing');
    if (pricing && pricing.content && Array.isArray(pricing.content.items)) {
        const hasFeatured = pricing.content.items.some(item => item.featured);
        if (pricing.content.items.length > 1 && !hasFeatured) {
            issues.push({
                level: 'info',
                area: 'UX',
                title: 'Тарифы без рекомендованного плана',
                detail: 'Когда все тарифы выглядят одинаково, пользователь дольше принимает решение. Отметьте один как "популярный" (featured).'
            });
        }
    }

    return issues;
}

module.exports = { analyzeAccessibility };
