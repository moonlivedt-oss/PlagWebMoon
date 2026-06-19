const SECTION_LAYOUTS = {
    hero: [
        { id: 'centered', label: 'По центру (классика)' },
        { id: 'split-left', label: 'Сплит: текст слева' },
        { id: 'split-right', label: 'Сплит: текст справа' },
        { id: 'minimal', label: 'Минимал (без эффектов)' }
    ],
    about: [
        { id: 'centered', label: 'По центру (классика)' },
        { id: 'two-column', label: 'Две колонки' },
        { id: 'with-image', label: 'С изображением сбоку' }
    ],
    services: [
        { id: 'cards-grid', label: 'Карточки (сетка)' },
        { id: 'list-icons', label: 'Список с иконками' },
        { id: 'numbered', label: 'Пронумерованный список' },
        { id: 'compact', label: 'Компактные плитки' }
    ],
    features: [
        { id: 'grid', label: 'Сетка (классика)' },
        { id: 'alternating', label: 'Чередующиеся блоки' },
        { id: 'icon-list', label: 'Горизонтальный список' }
    ],
    pricing: [
        { id: 'cards', label: 'Карточки (классика)' },
        { id: 'minimal', label: 'Минималистичный' },
        { id: 'comparison', label: 'Сравнительная таблица' }
    ],
    team: [
        { id: 'grid', label: 'Сетка карточек' },
        { id: 'cards-detailed', label: 'Подробные карточки' },
        { id: 'compact-row', label: 'Компактный ряд' }
    ],
    testimonials: [
        { id: 'grid', label: 'Сетка отзывов' },
        { id: 'single-large', label: 'Один крупный (карусель)' },
        { id: 'compact', label: 'Компактные плитки' }
    ],
    cta: [
        { id: 'centered', label: 'По центру (классика)' },
        { id: 'split', label: 'Сплит (текст + кнопка)' },
        { id: 'banner', label: 'Узкий баннер' }
    ],
    gallery: [
        { id: 'grid', label: 'Равная сетка' },
        { id: 'masonry', label: 'Masonry (разная высота)' },
        { id: 'showcase', label: 'Showcase (1 крупная + миниатюры)' }
    ],
    process: [
        { id: 'steps', label: 'Шаги (горизонтально)' },
        { id: 'vertical', label: 'Вертикальный список' }
    ]
};

module.exports = SECTION_LAYOUTS;
