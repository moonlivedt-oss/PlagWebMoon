function hexToHsl(hex) {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
        r = parseInt(hex[1] + hex[1], 16);
        g = parseInt(hex[2] + hex[2], 16);
        b = parseInt(hex[3] + hex[3], 16);
    } else {
        r = parseInt(hex.substr(1, 2), 16);
        g = parseInt(hex.substr(3, 2), 16);
        b = parseInt(hex.substr(5, 2), 16);
    }
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = ((g - b) / d + (g < b ? 6 : 0)); break;
            case g: h = ((b - r) / d + 2); break;
            case b: h = ((r - g) / d + 4); break;
        }
        h *= 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToHex(h, s, l) {
    s /= 100; l /= 100;
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => {
        const color = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
}

// Автоматически генерируем темную версию палитры из светлой
function generateDarkPalette(lightColors) {
    const primaryHsl = hexToHsl(lightColors.primary);
    const accentHsl = hexToHsl(lightColors.accent);
    return {
        primary: hslToHex(primaryHsl.h, Math.min(primaryHsl.s, 75), Math.max(55, primaryHsl.l)),
        secondary: '#1e1e2e',
        accent: hslToHex(accentHsl.h, Math.min(accentHsl.s, 80), Math.max(60, accentHsl.l)),
        background: '#0f0f1a',
        text: '#e5e7eb'
    };
}

// ============================================================
// ANALYZER: ACCESSIBILITY (контраст, размер шрифта, alt, lang)
// ============================================================

// Relative luminance по WCAG (https://www.w3.org/TR/WCAG21/#dfn-relative-luminance)
function relativeLuminance(hex) {
    const m = String(hex).trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (!m) return null;
    let h = m[1];
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const r = parseInt(h.slice(0, 2), 16) / 255;
    const g = parseInt(h.slice(2, 4), 16) / 255;
    const b = parseInt(h.slice(4, 6), 16) / 255;
    const toLin = (c) => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

function contrastRatio(fg, bg) {
    const L1 = relativeLuminance(fg);
    const L2 = relativeLuminance(bg);
    if (L1 === null || L2 === null) return null;
    const light = Math.max(L1, L2);
    const dark  = Math.min(L1, L2);
    return (light + 0.05) / (dark + 0.05);
}

module.exports = { hexToHsl, hslToHex, generateDarkPalette, relativeLuminance, contrastRatio };
