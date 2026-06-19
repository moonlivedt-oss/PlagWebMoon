const SCROLL_ANIMATIONS = {
    'fade-up':  { label: 'Появление снизу',  description: 'Стандартное fade + slide вверх (по умолчанию)' },
    'fade-in':  { label: 'Плавное появление', description: 'Только изменение прозрачности' },
    'slide-in': { label: 'Слайд сбоку',      description: 'Чередующиеся блоки выезжают слева и справа' },
    'scale-in': { label: 'Увеличение',       description: 'Появление с лёгким зумом' },
    'blur-in':  { label: 'Размытие',         description: 'Появление с расфокусировкой' },
    'rotate-in':{ label: 'Поворот',          description: 'Появление с лёгким разворотом' }
};

module.exports = SCROLL_ANIMATIONS;
