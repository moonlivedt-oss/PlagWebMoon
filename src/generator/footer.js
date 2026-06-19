const { escapeHtml, escapeAttr } = require('../utils/escape');

function renderFooter(data, siteName, year) {
    const f = data.footer || {};
    const layout = f.layout || 'simple';
    const copyright = f.copyright || `© ${year} ${siteName}. Все права защищены.`;

    if (layout === 'simple') {
        return `        <div class="container">
            <p class="footer-copyright">${escapeHtml(copyright)}</p>
        </div>`;
    }

    // Соцсети — массив { type, url }
    const socialIcons = { twitter: '𝕏', instagram: '📷', youtube: '▶', telegram: '✈', linkedin: 'in', github: '⌨', facebook: 'f', tiktok: '♪', vk: 'VK', dribbble: '●' };
    const socialLabels = { twitter: 'Twitter / X', instagram: 'Instagram', youtube: 'YouTube', telegram: 'Telegram', linkedin: 'LinkedIn', github: 'GitHub', facebook: 'Facebook', tiktok: 'TikTok', vk: 'ВКонтакте', dribbble: 'Dribbble' };
    const socials = Array.isArray(f.socials) ? f.socials.filter(s => s && s.url) : [];
    const socialsHtml = socials.length > 0 ? `
            <div class="footer-socials">
                ${socials.map(s => `<a href="${escapeAttr(s.url)}" class="footer-social" target="_blank" rel="noopener" aria-label="${escapeAttr(socialLabels[s.type] || s.type || '')}"><span aria-hidden="true">${escapeHtml(socialIcons[s.type] || '?')}</span></a>`).join('')}
            </div>` : '';

    // Колонки — массив { title, links: [{label, url}] }
    const columns = Array.isArray(f.columns) ? f.columns : [];
    const columnsHtml = columns.length > 0 ? `
            <div class="footer-columns">
                ${columns.map(col => `
                <div class="footer-column">
                    <h4>${escapeHtml(col.title || '')}</h4>
                    <ul>
                        ${(Array.isArray(col.links) ? col.links : []).map(link => `<li><a href="${escapeAttr(link.url || '#')}">${escapeHtml(link.label || '')}</a></li>`).join('')}
                    </ul>
                </div>`).join('')}
            </div>` : '';

    if (layout === 'columns') {
        return `        <div class="container">
            <div class="footer-main">
                ${columnsHtml}
            </div>
            <div class="footer-bottom">
                <p class="footer-copyright">${escapeHtml(copyright)}</p>
                ${socialsHtml}
            </div>
        </div>`;
    }

    // rich layout
    const about = f.about || `${siteName} — создаём решения, которые работают.`;
    return `        <div class="container">
            <div class="footer-main">
                <div class="footer-brand">
                    <a href="#" class="footer-logo">${escapeHtml(siteName)}</a>
                    <p class="footer-about">${escapeHtml(about)}</p>
                    ${socialsHtml}
                </div>
                ${columnsHtml}
            </div>
            <div class="footer-bottom">
                <p class="footer-copyright">${escapeHtml(copyright)}</p>
            </div>
        </div>`;
}

module.exports = { renderFooter };
