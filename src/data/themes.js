const THEMES = {
    modern:    { primary: '#3498db', secondary: '#2c3e50', accent: '#e74c3c', background: '#ffffff', text: '#1a1a1a', label: 'Современная' },
    dark:      { primary: '#6366f1', secondary: '#1e1b4b', accent: '#ec4899', background: '#0f0f1a', text: '#e5e7eb', label: 'Тёмная' },
    vibrant:   { primary: '#ff6b6b', secondary: '#4ecdc4', accent: '#ffe66d', background: '#ffffff', text: '#2d3436', label: 'Яркая' },
    nature:    { primary: '#10b981', secondary: '#065f46', accent: '#f59e0b', background: '#ffffff', text: '#1f2937', label: 'Природа' },
    ocean:     { primary: '#0ea5e9', secondary: '#0c4a6e', accent: '#06b6d4', background: '#f0f9ff', text: '#0f172a', label: 'Океан' },
    sunset:    { primary: '#f97316', secondary: '#9a3412', accent: '#dc2626', background: '#fff7ed', text: '#1c1917', label: 'Закат' },
    purple:    { primary: '#a855f7', secondary: '#6b21a8', accent: '#ec4899', background: '#faf5ff', text: '#1f2937', label: 'Фиолетовая' },
    minimal:   { primary: '#171717', secondary: '#404040', accent: '#737373', background: '#ffffff', text: '#171717', label: 'Минимал' },
    // Новые темы
    cyberpunk: { primary: '#00ff9f', secondary: '#0f0524', accent: '#ff2a6d', background: '#05010f', text: '#f0f0ff', label: 'Киберпанк' },
    retro80s:  { primary: '#ff006e', secondary: '#3a0ca3', accent: '#ffbe0b', background: '#1a0033', text: '#ffeef8', label: 'Ретро 80-е' },
    nordic:    { primary: '#5e81ac', secondary: '#2e3440', accent: '#bf616a', background: '#eceff4', text: '#2e3440', label: 'Скандинавский' },
    corporate: { primary: '#1e40af', secondary: '#1e293b', accent: '#0891b2', background: '#f8fafc', text: '#0f172a', label: 'Корпоративный' },
    creative:  { primary: '#fb7185', secondary: '#7c3aed', accent: '#facc15', background: '#fef3f2', text: '#3f3f46', label: 'Креативный' },
    forest:    { primary: '#16a34a', secondary: '#14532d', accent: '#ca8a04', background: '#f0fdf4', text: '#1c1917', label: 'Лес' },
    rose:      { primary: '#e11d48', secondary: '#881337', accent: '#fb923c', background: '#fff1f2', text: '#27272a', label: 'Роза' },
    midnight:  { primary: '#60a5fa', secondary: '#1e3a8a', accent: '#c084fc', background: '#020617', text: '#e2e8f0', label: 'Полуночный' },

    // Пастельные / нежные
    mint:      { primary: '#5eb3a0', secondary: '#2d5f54', accent: '#f4a8a8', background: '#f0faf5', text: '#1f2d2a', label: 'Мята' },
    lavender:  { primary: '#9b8fdb', secondary: '#5d4e96', accent: '#f0b86e', background: '#f7f4ff', text: '#2a2436', label: 'Лаванда' },
    peach:     { primary: '#f4a886', secondary: '#a8593e', accent: '#7fb7be', background: '#fff5ef', text: '#3a2820', label: 'Персик' },
    sky:       { primary: '#7eb6e8', secondary: '#3a6f9e', accent: '#f7b07a', background: '#f0f7fc', text: '#1f2e3d', label: 'Небесный' },
    blush:     { primary: '#e8a3b3', secondary: '#a05368', accent: '#b8d4a8', background: '#fdf4f6', text: '#3d2530', label: 'Румянец' },

    // Насыщенные / брендовые
    emerald:   { primary: '#059669', secondary: '#064e3b', accent: '#fbbf24', background: '#ffffff', text: '#0f172a', label: 'Изумруд' },
    ruby:      { primary: '#be123c', secondary: '#4c0519', accent: '#fbbf24', background: '#ffffff', text: '#1c0a10', label: 'Рубин' },
    gold:      { primary: '#ca8a04', secondary: '#713f12', accent: '#0891b2', background: '#fffbeb', text: '#1c1917', label: 'Золото' },
    electric:  { primary: '#2563eb', secondary: '#1e1b4b', accent: '#06b6d4', background: '#ffffff', text: '#0f172a', label: 'Электрик' },
    plum:      { primary: '#7c3aed', secondary: '#3b0764', accent: '#ec4899', background: '#ffffff', text: '#1e1b2e', label: 'Слива' },

    // Монохромные
    monoLight: { primary: '#27272a', secondary: '#52525b', accent: '#71717a', background: '#fafafa', text: '#18181b', label: 'Моно светлая' },
    monoDark:  { primary: '#fafafa', secondary: '#a1a1aa', accent: '#71717a', background: '#0a0a0a', text: '#e4e4e7', label: 'Моно тёмная' },
    slate:     { primary: '#475569', secondary: '#1e293b', accent: '#94a3b8', background: '#f8fafc', text: '#0f172a', label: 'Сланец' }
};

module.exports = THEMES;
