const COMPLEXITY_LEVELS = {
    light: {
        label: 'Лёгкий',
        icon: '🪶',
        description: 'Тот же набор секций, но в самом простом виде: без анимаций и эффектов — как сделал бы новичок',
        stylePreset: 'minimal',
        fontPreset: 'sans',
        animation: 'off',
        effects: { cursor: 'default', hover: 'subtle', cards: 'flat', parallax: false, scrollAnimation: 'fade-in' },
        siteBackground: 'none',
        footerLayout: 'simple',
        darkModeToggle: false,
        sections: [
            { type: 'hero', layout: 'minimal' },
            { type: 'about', layout: 'centered' },
            { type: 'services', layout: 'list-icons' },
            { type: 'testimonials', layout: 'grid' },
            { type: 'faq' },
            { type: 'contact' }
        ]
    },
    standard: {
        label: 'Простой',
        icon: '⚙️',
        description: 'Тот же набор секций, доработанный увереннее: аккуратные layout и анимации — уровень программиста',
        stylePreset: 'modern',
        fontPreset: 'display',
        animation: 'on',
        effects: { cursor: 'default', hover: 'lift', cards: 'flat', parallax: true, scrollAnimation: 'fade-up' },
        siteBackground: 'none',
        footerLayout: 'columns',
        darkModeToggle: true,
        sections: [
            { type: 'hero', layout: 'centered' },
            { type: 'about', layout: 'two-column' },
            { type: 'services', layout: 'cards-grid' },
            { type: 'testimonials', layout: 'single-large' },
            { type: 'faq' },
            { type: 'contact' }
        ]
    },
    complex: {
        label: 'Сложный',
        icon: '🚀',
        description: 'Тот же набор секций в максимальной проработке: фирменные эффекты, layout и анимации — уровень специалиста',
        stylePreset: 'modern',
        fontPreset: 'geometric',
        animation: 'slow',
        effects: { cursor: 'glow', hover: 'tilt', cards: 'glass', parallax: true, scrollAnimation: 'scale-in' },
        siteBackground: 'animated-blobs',
        footerLayout: 'rich',
        darkModeToggle: true,
        sections: [
            { type: 'hero', layout: 'split-right' },
            { type: 'about', layout: 'with-image' },
            { type: 'services', layout: 'numbered' },
            { type: 'testimonials', layout: 'single-large' },
            { type: 'faq' },
            { type: 'contact' }
        ]
    }
};

module.exports = COMPLEXITY_LEVELS;
