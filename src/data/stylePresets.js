const STYLE_PRESETS = {
    minimal: {
        label: 'Минимал',
        description: 'Много воздуха, тонкие линии, сдержанные тени',
        radius: '4px',
        cardShadow: '0 1px 3px rgba(0,0,0,0.04)',
        cardShadowHover: '0 4px 12px rgba(0,0,0,0.08)',
        sectionPadding: '7rem 0',
        heroPadding: '10rem 0',
        headingWeight: '500',
        bodyWeight: '400',
        cardBg: 'var(--color-background)',
        cardBorder: '1px solid var(--color-border)',
        buttonRadius: '4px',
        glass: false,
        gradient: false,
        animation: 'subtle'
    },
    modern: {
        label: 'Современный',
        description: 'Градиенты, glassmorphism, плавные анимации',
        radius: '16px',
        cardShadow: '0 4px 20px rgba(0,0,0,0.08)',
        cardShadowHover: '0 12px 40px rgba(0,0,0,0.15)',
        sectionPadding: '6rem 0',
        heroPadding: '8rem 0',
        headingWeight: '700',
        bodyWeight: '400',
        cardBg: 'var(--color-card)',
        cardBorder: '1px solid transparent',
        buttonRadius: '12px',
        glass: true,
        gradient: true,
        animation: 'smooth'
    },
    bold: {
        label: 'Bold / Brutalism',
        description: 'Крупная типографика, жирные границы, контраст',
        radius: '0px',
        cardShadow: '6px 6px 0 var(--color-text)',
        cardShadowHover: '10px 10px 0 var(--color-text)',
        sectionPadding: '5rem 0',
        heroPadding: '7rem 0',
        headingWeight: '900',
        bodyWeight: '500',
        cardBg: 'var(--color-background)',
        cardBorder: '3px solid var(--color-text)',
        buttonRadius: '0px',
        glass: false,
        gradient: false,
        animation: 'sharp'
    }
};

module.exports = STYLE_PRESETS;
