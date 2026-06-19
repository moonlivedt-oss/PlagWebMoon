const BACKGROUND_PRESETS = {
    none:              { label: 'Без фона',           description: 'Прозрачный, использует фон сайта',          animated: false },
    gradient:          { label: 'Градиент',           description: 'Плавный переход между цветами',             animated: false },
    'mesh-gradient':   { label: 'Mesh-градиент',      description: 'Несколько пятен цвета сливаются',           animated: false },
    blobs:             { label: 'Цветные пятна',      description: 'Декоративные blob-пятна по углам',          animated: false },
    geometric:         { label: 'Геометрия',          description: 'Стилизованные геометрические фигуры',       animated: false },
    dots:              { label: 'Точки',              description: 'Регулярная сетка точек',                    animated: false },
    grid:              { label: 'Сетка',              description: 'Тонкие линии в сетку',                      animated: false },
    noise:             { label: 'Шум',                description: 'Зернистая текстура поверх фона',            animated: false },
    'animated-gradient':{ label: 'Анимированный градиент', description: 'Цвета медленно перетекают друг в друга', animated: true },
    'animated-blobs':  { label: 'Парящие blob\u2019ы', description: 'Цветные пятна медленно плавают',           animated: true },
    particles:         { label: 'Частицы',            description: 'Маленькие частицы парят на фоне',           animated: true }
};

module.exports = BACKGROUND_PRESETS;
